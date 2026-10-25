var m5e = class {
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
            temperature: o,
            topP: s,
            topK: i,
            frequencyPenalty: a,
            presencePenalty: l,
            stopSequences: c,
            responseFormat: u,
            seed: d
          }) {
            var p;
            const h = e.type,
              m = [];
            null != i && m.push({
              type: "unsupported-setting",
              setting: "topK"
            }), null != u && "text" !== u.type && m.push({
              type: "unsupported-setting",
              setting: "responseFormat",
              details: "JSON response format is not supported."
            });
            const {
                prompt: f,
                stopSequences: g
              } = function ({
                prompt: e,
                inputFormat: t,
                user: r = "user",
                assistant: n = "assistant"
              }) {
                if ("prompt" === t && 1 === e.length && "user" === e[0].role && 1 === e[0].content.length && "text" === e[0].content[0].type) return {
                  prompt: e[0].content[0].text
                };
                let o = "";
                "system" === e[0].role && (o += `${e[0].content}\n\n`, e = e.slice(1));
                for (const {
                  role: t,
                  content: s
                } of e) switch (t) {
                  case "system":
                    throw new Yn({
                      message: "Unexpected system message in prompt: ${content}",
                      prompt: e
                    });
                  case "user":
                    o += `${r}:\n${s.map(e => {
                      switch (e.type) {
                        case "text":
                          return e.text;
                        case "image":
                          throw new Uo({
                            functionality: "images"
                          });
                      }
                    }).join("")}\n\n`;
                    break;
                  case "assistant":
                    o += `${n}:\n${s.map(e => {
                      switch (e.type) {
                        case "text":
                          return e.text;
                        case "tool-call":
                          throw new Uo({
                            functionality: "tool-call messages"
                          });
                      }
                    }).join("")}\n\n`;
                    break;
                  case "tool":
                    throw new Uo({
                      functionality: "tool messages"
                    });
                  default:
                    throw new Error(`Unsupported role: ${t}`);
                }
                return o += `${n}:\n`, {
                  prompt: o,
                  stopSequences: [`\n${r}:`]
                };
              }({
                prompt: r,
                inputFormat: t
              }),
              y = [...(null != g ? g : []), ...(null != c ? c : [])],
              v = {
                model: this.modelId,
                echo: this.settings.echo,
                logit_bias: this.settings.logitBias,
                logprobs: "number" == typeof this.settings.logprobs ? this.settings.logprobs : "boolean" == typeof this.settings.logprobs && this.settings.logprobs ? 0 : void 0,
                suffix: this.settings.suffix,
                user: this.settings.user,
                max_tokens: n,
                temperature: o,
                top_p: s,
                frequency_penalty: a,
                presence_penalty: l,
                seed: d,
                prompt: f,
                stop: y.length > 0 ? y : void 0
              };
            switch (h) {
              case "regular":
                if (null == (p = e.tools) ? void 0 : p.length) throw new Uo({
                  functionality: "tools"
                });
                if (e.toolChoice) throw new Uo({
                  functionality: "toolChoice"
                });
                return {
                  args: v,
                  warnings: m
                };
              case "object-json":
                throw new Uo({
                  functionality: "object-json mode"
                });
              case "object-tool":
                throw new Uo({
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
                value: o,
                rawValue: s
              } = await ss({
                url: this.config.url({
                  path: "/completions",
                  modelId: this.modelId
                }),
                headers: qo(this.config.headers(), e.headers),
                body: t,
                failedResponseHandler: o5e,
                successfulResponseHandler: us(f5e),
                abortSignal: e.abortSignal,
                fetch: this.config.fetch
              }),
              {
                prompt: i,
                ...a
              } = t,
              l = o.choices[0];
            return {
              text: l.text,
              usage: {
                promptTokens: o.usage.prompt_tokens,
                completionTokens: o.usage.completion_tokens
              },
              finishReason: r5e(l.finish_reason),
              logprobs: h5e(l.logprobs),
              rawCall: {
                rawPrompt: i,
                rawSettings: a
              },
              rawResponse: {
                headers: n,
                body: s
              },
              response: s5e(o),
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
                responseHeaders: o,
                value: s
              } = await ss({
                url: this.config.url({
                  path: "/completions",
                  modelId: this.modelId
                }),
                headers: qo(this.config.headers(), e.headers),
                body: n,
                failedResponseHandler: o5e,
                successfulResponseHandler: cs(g5e),
                abortSignal: e.abortSignal,
                fetch: this.config.fetch
              }),
              {
                prompt: i,
                ...a
              } = t;
            let l,
              c = "unknown",
              u = {
                promptTokens: Number.NaN,
                completionTokens: Number.NaN
              },
              d = !0;
            return {
              stream: s.pipeThrough(new TransformStream({
                transform(e, t) {
                  if (!e.success) return c = "error", void t.enqueue({
                    type: "error",
                    error: e.error
                  });
                  const r = e.value;
                  if ("error" in r) return c = "error", void t.enqueue({
                    type: "error",
                    error: r.error
                  });
                  d && (d = !1, t.enqueue({
                    type: "response-metadata",
                    ...s5e(r)
                  })), null != r.usage && (u = {
                    promptTokens: r.usage.prompt_tokens,
                    completionTokens: r.usage.completion_tokens
                  });
                  const n = r.choices[0];
                  null != (null == n ? void 0 : n.finish_reason) && (c = r5e(n.finish_reason)), null != (null == n ? void 0 : n.text) && t.enqueue({
                    type: "text-delta",
                    textDelta: n.text
                  });
                  const o = h5e(null == n ? void 0 : n.logprobs);
                  (null == o ? void 0 : o.length) && (void 0 === l && (l = []), l.push(...o));
                },
                flush(e) {
                  e.enqueue({
                    type: "finish",
                    finishReason: c,
                    logprobs: l,
                    usage: u
                  });
                }
              })),
              rawCall: {
                rawPrompt: i,
                rawSettings: a
              },
              rawResponse: {
                headers: o
              },
              warnings: r,
              request: {}
            };
          }
        },
        f5e = ys.Ik({
          id: ys.Yj().nullish(),
          created: ys.ai().nullish(),
          model: ys.Yj().nullish(),
          choices: ys.YO(ys.Ik({
            text: ys.Yj(),
            finish_reason: ys.Yj(),
            logprobs: ys.Ik({
              tokens: ys.YO(ys.Yj()),
              token_logprobs: ys.YO(ys.ai()),
              top_logprobs: ys.YO(ys.g1(ys.Yj(), ys.ai())).nullable()
            }).nullish()
          })),
          usage: ys.Ik({
            prompt_tokens: ys.ai(),
            completion_tokens: ys.ai()
          })
        }),
        g5e = ys.KC([ys.Ik({
          id: ys.Yj().nullish(),
          created: ys.ai().nullish(),
          model: ys.Yj().nullish(),
          choices: ys.YO(ys.Ik({
            text: ys.Yj(),
            finish_reason: ys.Yj().nullish(),
            index: ys.ai(),
            logprobs: ys.Ik({
              tokens: ys.YO(ys.Yj()),
              token_logprobs: ys.YO(ys.ai()),
              top_logprobs: ys.YO(ys.g1(ys.Yj(), ys.ai())).nullable()
            }).nullish()
          })),
          usage: ys.Ik({
            prompt_tokens: ys.ai(),
            completion_tokens: ys.ai()
          }).nullish()
        }), n5e]),
        y5e = class {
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
            if (e.length > this.maxEmbeddingsPerCall) throw new Io({
              provider: this.provider,
              modelId: this.modelId,
              maxEmbeddingsPerCall: this.maxEmbeddingsPerCall,
              values: e
            });
            const {
              responseHeaders: n,
              value: o
            } = await ss({
              url: this.config.url({
                path: "/embeddings",
                modelId: this.modelId
              }),
              headers: qo(this.config.headers(), t),
              body: {
                model: this.modelId,
                input: e,
                encoding_format: "float",
                dimensions: this.settings.dimensions,
                user: this.settings.user
              },
              failedResponseHandler: o5e,
              successfulResponseHandler: us(v5e),
              abortSignal: r,
              fetch: this.config.fetch
            });
            return {
              embeddings: o.data.map(e => e.embedding),
              usage: o.usage ? {
                tokens: o.usage.prompt_tokens
              } : void 0,
              rawResponse: {
                headers: n
              }
            };
          }
        },
        v5e = ys.Ik({
          data: ys.YO(ys.Ik({
            embedding: ys.YO(ys.ai())
          })),
          usage: ys.Ik({
            prompt_tokens: ys.ai()
          }).nullish()
        }),
        w5e = {
          "dall-e-3": 1,
          "dall-e-2": 10,
          "gpt-image-1": 10
        },
        b5e = new Set(["gpt-image-1"]),
        _5e = class {
          constructor(e, t, r) {
            this.modelId = e, this.settings = t, this.config = r, this.specificationVersion = "v1";
          }
          get maxImagesPerCall() {
            var e, t;
            return null != (t = null != (e = this.settings.maxImagesPerCall) ? e : w5e[this.modelId]) ? t : 1;
          }
          get provider() {
            return this.config.provider;
          }
          async doGenerate({
            prompt: e,
            n: t,
            size: r,
            aspectRatio: n,
            seed: o,
            providerOptions: s,
            headers: i,
            abortSignal: a
          }) {
            var l, c, u, d;
            const p = [];
            null != n && p.push({
              type: "unsupported-setting",
              setting: "aspectRatio",
              details: "This model does not support aspect ratio. Use `size` instead."
            }), null != o && p.push({
              type: "unsupported-setting",
              setting: "seed"
            });
            const h = null != (u = null == (c = null == (l = this.config._internal) ? void 0 : l.currentDate) ? void 0 : c.call(l)) ? u : new Date(),
              {
                value: m,
                responseHeaders: f
              } = await ss({
                url: this.config.url({
                  path: "/images/generations",
                  modelId: this.modelId
                }),
                headers: qo(this.config.headers(), i),
                body: {
                  model: this.modelId,
                  prompt: e,
                  n: t,
                  size: r,
                  ...(null != (d = s.openai) ? d : {}),
                  ...(b5e.has(this.modelId) ? {} : {
                    response_format: "b64_json"
                  })
                },
                failedResponseHandler: o5e,
                successfulResponseHandler: us(S5e),
                abortSignal: a,
                fetch: this.config.fetch
              });
            return {
              images: m.data.map(e => e.b64_json),
              warnings: p,
              response: {
                timestamp: h,
                modelId: this.modelId,
                headers: f
              }
            };
          }
        },
        S5e = ys.Ik({
          data: ys.YO(ys.Ik({
            b64_json: ys.Yj()
          }))
        }),
        x5e = ys.Ik({
          include: ys.YO(ys.Yj()).nullish(),
          language: ys.Yj().nullish(),
          prompt: ys.Yj().nullish(),
          temperature: ys.ai().min(0).max(1).nullish().default(0),
          timestampGranularities: ys.YO(ys.k5(["word", "segment"])).nullish().default(["segment"])
        }),
        k5e = {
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
        T5e = class {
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
            var n, o, s, i, a;
            const l = ns({
                provider: "openai",
                providerOptions: r,
                schema: x5e
              }),
              c = new FormData(),
              u = e instanceof Uint8Array ? new Blob([e]) : new Blob([hs(e)]);
            if (c.append("model", this.modelId), c.append("file", new File([u], "audio", {
              type: t
            })), l) {
              const e = {
                include: null != (n = l.include) ? n : void 0,
                language: null != (o = l.language) ? o : void 0,
                prompt: null != (s = l.prompt) ? s : void 0,
                temperature: null != (i = l.temperature) ? i : void 0,
                timestamp_granularities: null != (a = l.timestampGranularities) ? a : void 0
              };
              for (const t in e) {
                const r = e[t];
                void 0 !== r && c.append(t, String(r));
              }
            }
            return {
              formData: c,
              warnings: []
            };
          }
          async doGenerate(e) {
            var t, r, n, o, s, i;
            const a = null != (n = null == (r = null == (t = this.config._internal) ? void 0 : t.currentDate) ? void 0 : r.call(t)) ? n : new Date(),
              {
                formData: l,
                warnings: c
              } = this.getArgs(e),
              {
                value: u,
                responseHeaders: d,
                rawValue: p
              } = await (async ({
                url: e,
                headers: t,
                formData: r,
                failedResponseHandler: n,
                successfulResponseHandler: o,
                abortSignal: s,
                fetch: i
              }) => is({
                url: e,
                headers: t,
                body: {
                  content: r,
                  values: Object.fromEntries(r.entries())
                },
                failedResponseHandler: n,
                successfulResponseHandler: o,
                abortSignal: s,
                fetch: i
              }))({
                url: this.config.url({
                  path: "/audio/transcriptions",
                  modelId: this.modelId
                }),
                headers: qo(this.config.headers(), e.headers),
                formData: l,
                failedResponseHandler: o5e,
                successfulResponseHandler: us(E5e),
                abortSignal: e.abortSignal,
                fetch: this.config.fetch
              }),
              h = null != u.language && u.language in k5e ? k5e[u.language] : void 0;
            return {
              text: u.text,
              segments: null != (s = null == (o = u.words) ? void 0 : o.map(e => ({
                text: e.word,
                startSecond: e.start,
                endSecond: e.end
              }))) ? s : [],
              language: h,
              durationInSeconds: null != (i = u.duration) ? i : void 0,
              warnings: c,
              response: {
                timestamp: a,
                modelId: this.modelId,
                headers: d,
                body: p
              }
            };
          }
        },
        E5e = ys.Ik({
          text: ys.Yj(),
          language: ys.Yj().nullish(),
          duration: ys.ai().nullish(),
          words: ys.YO(ys.Ik({
            word: ys.Yj(),
            start: ys.ai(),
            end: ys.ai()
          })).nullish()
        });
      function C5e(e) {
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
      function I5e({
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