var I = class {
          constructor(e, t, r) {
            this.specificationVersion = "v1", this.defaultObjectGenerationMode = void 0, this.modelId = e, this.settings = t, this.config = r;
          }
          get provider() {
            return this.config.provider;
          }
          getArgs({
            mode: e,
            inputFormat: t,
            prompt: r,
            maxTokens: n,
            temperature: s,
            topP: o,
            topK: i,
            frequencyPenalty: a,
            presencePenalty: c,
            stopSequences: u,
            responseFormat: d,
            seed: p
          }) {
            var m;
            const h = e.type,
              f = [];
            null != i && f.push({
              type: "unsupported-setting",
              setting: "topK"
            }), null != d && "text" !== d.type && f.push({
              type: "unsupported-setting",
              setting: "responseFormat",
              details: "JSON response format is not supported."
            });
            const {
                prompt: g,
                stopSequences: y
              } = function ({
                prompt: e,
                inputFormat: t,
                user: r = "user",
                assistant: n = "assistant"
              }) {
                if ("prompt" === t && 1 === e.length && "user" === e[0].role && 1 === e[0].content.length && "text" === e[0].content[0].type) return {
                  prompt: e[0].content[0].text
                };
                let s = "";
                "system" === e[0].role && (s += `${e[0].content}\n\n`, e = e.slice(1));
                for (const {
                  role: t,
                  content: o
                } of e) switch (t) {
                  case "system":
                    throw new l.M3({
                      message: "Unexpected system message in prompt: ${content}",
                      prompt: e
                    });
                  case "user":
                    s += `${r}:\n${o.map(e => {
                      switch (e.type) {
                        case "text":
                          return e.text;
                        case "image":
                          throw new l.b8({
                            functionality: "images"
                          });
                      }
                    }).join("")}\n\n`;
                    break;
                  case "assistant":
                    s += `${n}:\n${o.map(e => {
                      switch (e.type) {
                        case "text":
                          return e.text;
                        case "tool-call":
                          throw new l.b8({
                            functionality: "tool-call messages"
                          });
                      }
                    }).join("")}\n\n`;
                    break;
                  case "tool":
                    throw new l.b8({
                      functionality: "tool messages"
                    });
                  default:
                    throw new Error(`Unsupported role: ${t}`);
                }
                return s += `${n}:\n`, {
                  prompt: s,
                  stopSequences: [`\n${r}:`]
                };
              }({
                prompt: r,
                inputFormat: t
              }),
              w = [...(null != y ? y : []), ...(null != u ? u : [])],
              v = {
                model: this.modelId,
                echo: this.settings.echo,
                logit_bias: this.settings.logitBias,
                logprobs: "number" == typeof this.settings.logprobs ? this.settings.logprobs : "boolean" == typeof this.settings.logprobs && this.settings.logprobs ? 0 : void 0,
                suffix: this.settings.suffix,
                user: this.settings.user,
                max_tokens: n,
                temperature: s,
                top_p: o,
                frequency_penalty: a,
                presence_penalty: c,
                seed: p,
                prompt: g,
                stop: w.length > 0 ? w : void 0
              };
            switch (h) {
              case "regular":
                if (null == (m = e.tools) ? void 0 : m.length) throw new l.b8({
                  functionality: "tools"
                });
                if (e.toolChoice) throw new l.b8({
                  functionality: "toolChoice"
                });
                return {
                  args: v,
                  warnings: f
                };
              case "object-json":
                throw new l.b8({
                  functionality: "object-json mode"
                });
              case "object-tool":
                throw new l.b8({
                  functionality: "object-tool mode"
                });
              default:
                throw new Error(`Unsupported type: ${h}`);
            }
          }
          async doGenerate(e) {
            const {
                args: t,
                warnings: r
              } = this.getArgs(e),
              {
                responseHeaders: n,
                value: s,
                rawValue: o
              } = await (0, c.GU)({
                url: this.config.url({
                  path: "/completions",
                  modelId: this.modelId
                }),
                headers: (0, c.m2)(this.config.headers(), e.headers),
                body: t,
                failedResponseHandler: h,
                successfulResponseHandler: (0, c.cV)(x),
                abortSignal: e.abortSignal,
                fetch: this.config.fetch
              }),
              {
                prompt: i,
                ...a
              } = t,
              l = s.choices[0];
            return {
              text: l.text,
              usage: {
                promptTokens: s.usage.prompt_tokens,
                completionTokens: s.usage.completion_tokens
              },
              finishReason: p(l.finish_reason),
              logprobs: k(l.logprobs),
              rawCall: {
                rawPrompt: i,
                rawSettings: a
              },
              rawResponse: {
                headers: n,
                body: o
              },
              response: f(s),
              warnings: r,
              request: {}
            };
          }
          async doStream(e) {
            const {
                args: t,
                warnings: r
              } = this.getArgs(e),
              n = {
                ...t,
                stream: !0,
                stream_options: "strict" === this.config.compatibility ? {
                  include_usage: !0
                } : void 0
              },
              {
                responseHeaders: s,
                value: o
              } = await (0, c.GU)({
                url: this.config.url({
                  path: "/completions",
                  modelId: this.modelId
                }),
                headers: (0, c.m2)(this.config.headers(), e.headers),
                body: n,
                failedResponseHandler: h,
                successfulResponseHandler: (0, c.Ds)(E),
                abortSignal: e.abortSignal,
                fetch: this.config.fetch
              }),
              {
                prompt: i,
                ...a
              } = t;
            let l,
              u = "unknown",
              d = {
                promptTokens: Number.NaN,
                completionTokens: Number.NaN
              },
              m = !0;
            return {
              stream: o.pipeThrough(new TransformStream({
                transform(e, t) {
                  if (!e.success) return u = "error", void t.enqueue({
                    type: "error",
                    error: e.error
                  });
                  const r = e.value;
                  if ("error" in r) return u = "error", void t.enqueue({
                    type: "error",
                    error: r.error
                  });
                  m && (m = !1, t.enqueue({
                    type: "response-metadata",
                    ...f(r)
                  })), null != r.usage && (d = {
                    promptTokens: r.usage.prompt_tokens,
                    completionTokens: r.usage.completion_tokens
                  });
                  const n = r.choices[0];
                  null != (null == n ? void 0 : n.finish_reason) && (u = p(n.finish_reason)), null != (null == n ? void 0 : n.text) && t.enqueue({
                    type: "text-delta",
                    textDelta: n.text
                  });
                  const s = k(null == n ? void 0 : n.logprobs);
                  (null == s ? void 0 : s.length) && (void 0 === l && (l = []), l.push(...s));
                },
                flush(e) {
                  e.enqueue({
                    type: "finish",
                    finishReason: u,
                    logprobs: l,
                    usage: d
                  });
                }
              })),
              rawCall: {
                rawPrompt: i,
                rawSettings: a
              },
              rawResponse: {
                headers: s
              },
              warnings: r,
              request: {}
            };
          }
        },
        x = u.Ik({
          id: u.Yj().nullish(),
          created: u.ai().nullish(),
          model: u.Yj().nullish(),
          choices: u.YO(u.Ik({
            text: u.Yj(),
            finish_reason: u.Yj(),
            logprobs: u.Ik({
              tokens: u.YO(u.Yj()),
              token_logprobs: u.YO(u.ai()),
              top_logprobs: u.YO(u.g1(u.Yj(), u.ai())).nullable()
            }).nullish()
          })),
          usage: u.Ik({
            prompt_tokens: u.ai(),
            completion_tokens: u.ai()
          })
        }),
        E = u.KC([u.Ik({
          id: u.Yj().nullish(),
          created: u.ai().nullish(),
          model: u.Yj().nullish(),
          choices: u.YO(u.Ik({
            text: u.Yj(),
            finish_reason: u.Yj().nullish(),
            index: u.ai(),
            logprobs: u.Ik({
              tokens: u.YO(u.Yj()),
              token_logprobs: u.YO(u.ai()),
              top_logprobs: u.YO(u.g1(u.Yj(), u.ai())).nullable()
            }).nullish()
          })),
          usage: u.Ik({
            prompt_tokens: u.ai(),
            completion_tokens: u.ai()
          }).nullish()
        }), m]),
        C = class {
          constructor(e, t, r) {
            this.specificationVersion = "v1", this.modelId = e, this.settings = t, this.config = r;
          }
          get provider() {
            return this.config.provider;
          }
          get maxEmbeddingsPerCall() {
            var e;
            return null != (e = this.settings.maxEmbeddingsPerCall) ? e : 2048;
          }
          get supportsParallelCalls() {
            var e;
            return null == (e = this.settings.supportsParallelCalls) || e;
          }
          async doEmbed({
            values: e,
            headers: t,
            abortSignal: r
          }) {
            if (e.length > this.maxEmbeddingsPerCall) throw new l.Ch({
              provider: this.provider,
              modelId: this.modelId,
              maxEmbeddingsPerCall: this.maxEmbeddingsPerCall,
              values: e
            });
            const {
              responseHeaders: n,
              value: s
            } = await (0, c.GU)({
              url: this.config.url({
                path: "/embeddings",
                modelId: this.modelId
              }),
              headers: (0, c.m2)(this.config.headers(), t),
              body: {
                model: this.modelId,
                input: e,
                encoding_format: "float",
                dimensions: this.settings.dimensions,
                user: this.settings.user
              },
              failedResponseHandler: h,
              successfulResponseHandler: (0, c.cV)(T),
              abortSignal: r,
              fetch: this.config.fetch
            });
            return {
              embeddings: s.data.map(e => e.embedding),
              usage: s.usage ? {
                tokens: s.usage.prompt_tokens
              } : void 0,
              rawResponse: {
                headers: n
              }
            };
          }
        },
        T = u.Ik({
          data: u.YO(u.Ik({
            embedding: u.YO(u.ai())
          })),
          usage: u.Ik({
            prompt_tokens: u.ai()
          }).nullish()
        }),
        P = {
          "dall-e-3": 1,
          "dall-e-2": 10,
          "gpt-image-1": 10
        },
        A = new Set(["gpt-image-1"]),
        J = class {
          constructor(e, t, r) {
            this.modelId = e, this.settings = t, this.config = r, this.specificationVersion = "v1";
          }
          get maxImagesPerCall() {
            var e, t;
            return null != (t = null != (e = this.settings.maxImagesPerCall) ? e : P[this.modelId]) ? t : 1;
          }
          get provider() {
            return this.config.provider;
          }
          async doGenerate({
            prompt: e,
            n: t,
            size: r,
            aspectRatio: n,
            seed: s,
            providerOptions: o,
            headers: i,
            abortSignal: a
          }) {
            var l, u, d, p;
            const m = [];
            null != n && m.push({
              type: "unsupported-setting",
              setting: "aspectRatio",
              details: "This model does not support aspect ratio. Use `size` instead."
            }), null != s && m.push({
              type: "unsupported-setting",
              setting: "seed"
            });
            const f = null != (d = null == (u = null == (l = this.config._internal) ? void 0 : l.currentDate) ? void 0 : u.call(l)) ? d : new Date(),
              {
                value: g,
                responseHeaders: y
              } = await (0, c.GU)({
                url: this.config.url({
                  path: "/images/generations",
                  modelId: this.modelId
                }),
                headers: (0, c.m2)(this.config.headers(), i),
                body: {
                  model: this.modelId,
                  prompt: e,
                  n: t,
                  size: r,
                  ...(null != (p = o.openai) ? p : {}),
                  ...(A.has(this.modelId) ? {} : {
                    response_format: "b64_json"
                  })
                },
                failedResponseHandler: h,
                successfulResponseHandler: (0, c.cV)(R),
                abortSignal: a,
                fetch: this.config.fetch
              });
            return {
              images: g.data.map(e => e.b64_json),
              warnings: m,
              response: {
                timestamp: f,
                modelId: this.modelId,
                headers: y
              }
            };
          }
        },
        R = u.Ik({
          data: u.YO(u.Ik({
            b64_json: u.Yj()
          }))
        }),
        B = u.Ik({
          include: u.YO(u.Yj()).nullish(),
          language: u.Yj().nullish(),
          prompt: u.Yj().nullish(),
          temperature: u.ai().min(0).max(1).nullish().default(0),
          timestampGranularities: u.YO(u.k5(["word", "segment"])).nullish().default(["segment"])
        }),
        M = {
          afrikaans: "af",
          arabic: "ar",
          armenian: "hy",
          azerbaijani: "az",
          belarusian: "be",
          bosnian: "bs",
          bulgarian: "bg",
          catalan: "ca",
          chinese: "zh",
          croatian: "hr",
          czech: "cs",
          danish: "da",
          dutch: "nl",
          english: "en",
          estonian: "et",
          finnish: "fi",
          french: "fr",
          galician: "gl",
          german: "de",
          greek: "el",
          hebrew: "he",
          hindi: "hi",
          hungarian: "hu",
          icelandic: "is",
          indonesian: "id",
          italian: "it",
          japanese: "ja",
          kannada: "kn",
          kazakh: "kk",
          korean: "ko",
          latvian: "lv",
          lithuanian: "lt",
          macedonian: "mk",
          malay: "ms",
          marathi: "mr",
          maori: "mi",
          nepali: "ne",
          norwegian: "no",
          persian: "fa",
          polish: "pl",
          portuguese: "pt",
          romanian: "ro",
          russian: "ru",
          serbian: "sr",
          slovak: "sk",
          slovenian: "sl",
          spanish: "es",
          swahili: "sw",
          swedish: "sv",
          tagalog: "tl",
          tamil: "ta",
          thai: "th",
          turkish: "tr",
          ukrainian: "uk",
          urdu: "ur",
          vietnamese: "vi",
          welsh: "cy"
        },
        q = class {
          constructor(e, t) {
            this.modelId = e, this.config = t, this.specificationVersion = "v1";
          }
          get provider() {
            return this.config.provider;
          }
          getArgs({
            audio: e,
            mediaType: t,
            providerOptions: r
          }) {
            var n, s, o, i, a;
            const l = (0, c.xI)({
                provider: "openai",
                providerOptions: r,
                schema: B
              }),
              u = new FormData(),
              d = e instanceof Uint8Array ? new Blob([e]) : new Blob([(0, c.Z9)(e)]);
            if (u.append("model", this.modelId), u.append("file", new File([d], "audio", {
              type: t
            })), l) {
              const e = {
                include: null != (n = l.include) ? n : void 0,
                language: null != (s = l.language) ? s : void 0,
                prompt: null != (o = l.prompt) ? o : void 0,
                temperature: null != (i = l.temperature) ? i : void 0,
                timestamp_granularities: null != (a = l.timestampGranularities) ? a : void 0
              };
              for (const t in e) {
                const r = e[t];
                void 0 !== r && u.append(t, String(r));
              }
            }
            return {
              formData: u,
              warnings: []
            };
          }
          async doGenerate(e) {
            var t, r, n, s, o, i;
            const a = null != (n = null == (r = null == (t = this.config._internal) ? void 0 : t.currentDate) ? void 0 : r.call(t)) ? n : new Date(),
              {
                formData: l,
                warnings: u
              } = this.getArgs(e),
              {
                value: d,
                responseHeaders: p,
                rawValue: m
              } = await (0, c.S)({
                url: this.config.url({
                  path: "/audio/transcriptions",
                  modelId: this.modelId
                }),
                headers: (0, c.m2)(this.config.headers(), e.headers),
                formData: l,
                failedResponseHandler: h,
                successfulResponseHandler: (0, c.cV)(O),
                abortSignal: e.abortSignal,
                fetch: this.config.fetch
              }),
              f = null != d.language && d.language in M ? M[d.language] : void 0;
            return {
              text: d.text,
              segments: null != (o = null == (s = d.words) ? void 0 : s.map(e => ({
                text: e.word,
                startSecond: e.start,
                endSecond: e.end
              }))) ? o : [],
              language: f,
              durationInSeconds: null != (i = d.duration) ? i : void 0,
              warnings: u,
              response: {
                timestamp: a,
                modelId: this.modelId,
                headers: p,
                body: m
              }
            };
          }
        },
        O = u.Ik({
          text: u.Yj(),
          language: u.Yj().nullish(),
          duration: u.ai().nullish(),
          words: u.YO(u.Ik({
            word: u.Yj(),
            start: u.ai(),
            end: u.ai()
          })).nullish()
        });
      function D(e) {
        const t = Array.isArray(e.content) ? e.content : [];
        return t.some(e => "image" === e.type) ? t.map(e => "image" === e.type ? {
          type: "input_image",
          image_url: /^(data:|https?:\/\/)/.test(e.data) ? e.data : `data:${"string" == typeof e.mimeType && "" !== e.mimeType.trim() ? e.mimeType : "image/png"};base64,${e.data}`,
          detail: "auto"
        } : {
          type: "input_text",
          text: e.text
        }) : void 0 === e.result ? t.filter(e => "text" === e.type).map(e => e.text).join("\n") : "string" == typeof e.result ? e.result : JSON.stringify(e.result);
      }
      function N({
        finishReason: e,
        hasToolCalls: t
      }) {
        switch (e) {
          case void 0:
          case null:
            return t ? "tool-calls" : "stop";
          case "max_output_tokens":
            return "length";
          case "content_filter":
            return "content-filter";
          default:
            return t ? "tool-calls" : "unknown";
        }
      }