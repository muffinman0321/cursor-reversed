var ENe = class {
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
            stopSequences: l,
            responseFormat: u,
            seed: d
          }) {
            var p;
            const m = e.type,
              h = [];
            null != i && h.push({
              type: "unsupported-setting",
              setting: "topK"
            }), null != u && "text" !== u.type && h.push({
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
                let s = "";
                "system" === e[0].role && (s += `${e[0].content}\n\n`, e = e.slice(1));
                for (const {
                  role: t,
                  content: o
                } of e) switch (t) {
                  case "system":
                    throw new Kr({
                      message: "Unexpected system message in prompt: ${content}",
                      prompt: e
                    });
                  case "user":
                    s += `${r}:\n${o.map(e => {
                      switch (e.type) {
                        case "text":
                          return e.text;
                        case "image":
                          throw new Nn({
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
                          throw new Nn({
                            functionality: "tool-call messages"
                          });
                      }
                    }).join("")}\n\n`;
                    break;
                  case "tool":
                    throw new Nn({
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
              y = [...(null != g ? g : []), ...(null != l ? l : [])],
              w = {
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
                seed: d,
                prompt: f,
                stop: y.length > 0 ? y : void 0
              };
            switch (m) {
              case "regular":
                if (null == (p = e.tools) ? void 0 : p.length) throw new Nn({
                  functionality: "tools"
                });
                if (e.toolChoice) throw new Nn({
                  functionality: "toolChoice"
                });
                return {
                  args: w,
                  warnings: h
                };
              case "object-json":
                throw new Nn({
                  functionality: "object-json mode"
                });
              case "object-tool":
                throw new Nn({
                  functionality: "object-tool mode"
                });
              default:
                throw new Error(`Unsupported type: ${m}`);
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
              } = await os({
                url: this.config.url({
                  path: "/completions",
                  modelId: this.modelId
                }),
                headers: Ln(this.config.headers(), e.headers),
                body: t,
                failedResponseHandler: fNe,
                successfulResponseHandler: us(INe),
                abortSignal: e.abortSignal,
                fetch: this.config.fetch
              }),
              {
                prompt: i,
                ...a
              } = t,
              c = s.choices[0];
            return {
              text: c.text,
              usage: {
                promptTokens: s.usage.prompt_tokens,
                completionTokens: s.usage.completion_tokens
              },
              finishReason: mNe(c.finish_reason),
              logprobs: xNe(c.logprobs),
              rawCall: {
                rawPrompt: i,
                rawSettings: a
              },
              rawResponse: {
                headers: n,
                body: o
              },
              response: gNe(s),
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
              } = await os({
                url: this.config.url({
                  path: "/completions",
                  modelId: this.modelId
                }),
                headers: Ln(this.config.headers(), e.headers),
                body: n,
                failedResponseHandler: fNe,
                successfulResponseHandler: ls(TNe),
                abortSignal: e.abortSignal,
                fetch: this.config.fetch
              }),
              {
                prompt: i,
                ...a
              } = t;
            let c,
              l = "unknown",
              u = {
                promptTokens: Number.NaN,
                completionTokens: Number.NaN
              },
              d = !0;
            return {
              stream: o.pipeThrough(new TransformStream({
                transform(e, t) {
                  if (!e.success) return l = "error", void t.enqueue({
                    type: "error",
                    error: e.error
                  });
                  const r = e.value;
                  if ("error" in r) return l = "error", void t.enqueue({
                    type: "error",
                    error: r.error
                  });
                  d && (d = !1, t.enqueue({
                    type: "response-metadata",
                    ...gNe(r)
                  })), null != r.usage && (u = {
                    promptTokens: r.usage.prompt_tokens,
                    completionTokens: r.usage.completion_tokens
                  });
                  const n = r.choices[0];
                  null != (null == n ? void 0 : n.finish_reason) && (l = mNe(n.finish_reason)), null != (null == n ? void 0 : n.text) && t.enqueue({
                    type: "text-delta",
                    textDelta: n.text
                  });
                  const s = xNe(null == n ? void 0 : n.logprobs);
                  (null == s ? void 0 : s.length) && (void 0 === c && (c = []), c.push(...s));
                },
                flush(e) {
                  e.enqueue({
                    type: "finish",
                    finishReason: l,
                    logprobs: c,
                    usage: u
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
        INe = ys.Ik({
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
        TNe = ys.KC([ys.Ik({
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
        }), hNe]),
        CNe = class {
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
            if (e.length > this.maxEmbeddingsPerCall) throw new Cn({
              provider: this.provider,
              modelId: this.modelId,
              maxEmbeddingsPerCall: this.maxEmbeddingsPerCall,
              values: e
            });
            const {
              responseHeaders: n,
              value: s
            } = await os({
              url: this.config.url({
                path: "/embeddings",
                modelId: this.modelId
              }),
              headers: Ln(this.config.headers(), t),
              body: {
                model: this.modelId,
                input: e,
                encoding_format: "float",
                dimensions: this.settings.dimensions,
                user: this.settings.user
              },
              failedResponseHandler: fNe,
              successfulResponseHandler: us(PNe),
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
        PNe = ys.Ik({
          data: ys.YO(ys.Ik({
            embedding: ys.YO(ys.ai())
          })),
          usage: ys.Ik({
            prompt_tokens: ys.ai()
          }).nullish()
        }),
        ANe = {
          "dall-e-3": 1,
          "dall-e-2": 10,
          "gpt-image-1": 10
        },
        RNe = new Set(["gpt-image-1"]),
        MNe = class {
          constructor(e, t, r) {
            this.modelId = e, this.settings = t, this.config = r, this.specificationVersion = "v1";
          }
          get maxImagesPerCall() {
            var e, t;
            return null != (t = null != (e = this.settings.maxImagesPerCall) ? e : ANe[this.modelId]) ? t : 1;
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
            var c, l, u, d;
            const p = [];
            null != n && p.push({
              type: "unsupported-setting",
              setting: "aspectRatio",
              details: "This model does not support aspect ratio. Use `size` instead."
            }), null != s && p.push({
              type: "unsupported-setting",
              setting: "seed"
            });
            const m = null != (u = null == (l = null == (c = this.config._internal) ? void 0 : c.currentDate) ? void 0 : l.call(c)) ? u : new Date(),
              {
                value: h,
                responseHeaders: f
              } = await os({
                url: this.config.url({
                  path: "/images/generations",
                  modelId: this.modelId
                }),
                headers: Ln(this.config.headers(), i),
                body: {
                  model: this.modelId,
                  prompt: e,
                  n: t,
                  size: r,
                  ...(null != (d = o.openai) ? d : {}),
                  ...(RNe.has(this.modelId) ? {} : {
                    response_format: "b64_json"
                  })
                },
                failedResponseHandler: fNe,
                successfulResponseHandler: us(JNe),
                abortSignal: a,
                fetch: this.config.fetch
              });
            return {
              images: h.data.map(e => e.b64_json),
              warnings: p,
              response: {
                timestamp: m,
                modelId: this.modelId,
                headers: f
              }
            };
          }
        },
        JNe = ys.Ik({
          data: ys.YO(ys.Ik({
            b64_json: ys.Yj()
          }))
        }),
        ONe = ys.Ik({
          include: ys.YO(ys.Yj()).nullish(),
          language: ys.Yj().nullish(),
          prompt: ys.Yj().nullish(),
          temperature: ys.ai().min(0).max(1).nullish().default(0),
          timestampGranularities: ys.YO(ys.k5(["word", "segment"])).nullish().default(["segment"])
        }),
        BNe = {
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
        DNe = class {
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
            const c = ns({
                provider: "openai",
                providerOptions: r,
                schema: ONe
              }),
              l = new FormData(),
              u = e instanceof Uint8Array ? new Blob([e]) : new Blob([ms(e)]);
            if (l.append("model", this.modelId), l.append("file", new File([u], "audio", {
              type: t
            })), c) {
              const e = {
                include: null != (n = c.include) ? n : void 0,
                language: null != (s = c.language) ? s : void 0,
                prompt: null != (o = c.prompt) ? o : void 0,
                temperature: null != (i = c.temperature) ? i : void 0,
                timestamp_granularities: null != (a = c.timestampGranularities) ? a : void 0
              };
              for (const t in e) {
                const r = e[t];
                void 0 !== r && l.append(t, String(r));
              }
            }
            return {
              formData: l,
              warnings: []
            };
          }
          async doGenerate(e) {
            var t, r, n, s, o, i;
            const a = null != (n = null == (r = null == (t = this.config._internal) ? void 0 : t.currentDate) ? void 0 : r.call(t)) ? n : new Date(),
              {
                formData: c,
                warnings: l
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
                successfulResponseHandler: s,
                abortSignal: o,
                fetch: i
              }) => is({
                url: e,
                headers: t,
                body: {
                  content: r,
                  values: Object.fromEntries(r.entries())
                },
                failedResponseHandler: n,
                successfulResponseHandler: s,
                abortSignal: o,
                fetch: i
              }))({
                url: this.config.url({
                  path: "/audio/transcriptions",
                  modelId: this.modelId
                }),
                headers: Ln(this.config.headers(), e.headers),
                formData: c,
                failedResponseHandler: fNe,
                successfulResponseHandler: us(qNe),
                abortSignal: e.abortSignal,
                fetch: this.config.fetch
              }),
              m = null != u.language && u.language in BNe ? BNe[u.language] : void 0;
            return {
              text: u.text,
              segments: null != (o = null == (s = u.words) ? void 0 : s.map(e => ({
                text: e.word,
                startSecond: e.start,
                endSecond: e.end
              }))) ? o : [],
              language: m,
              durationInSeconds: null != (i = u.duration) ? i : void 0,
              warnings: l,
              response: {
                timestamp: a,
                modelId: this.modelId,
                headers: d,
                body: p
              }
            };
          }
        },
        qNe = ys.Ik({
          text: ys.Yj(),
          language: ys.Yj().nullish(),
          duration: ys.ai().nullish(),
          words: ys.YO(ys.Ik({
            word: ys.Yj(),
            start: ys.ai(),
            end: ys.ai()
          })).nullish()
        });
      function NNe(e) {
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
      function FNe({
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