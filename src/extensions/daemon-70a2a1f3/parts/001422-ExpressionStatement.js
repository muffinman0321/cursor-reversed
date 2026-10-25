OpenAICompletionLanguageModel = class {
      constructor(modelId, settings, config2) {
        this.specificationVersion = "v1";
        this.defaultObjectGenerationMode = void 0;
        this.modelId = modelId;
        this.settings = settings;
        this.config = config2;
      }
      get provider() {
        return this.config.provider;
      }
      getArgs({
        mode,
        inputFormat,
        prompt,
        maxTokens,
        temperature,
        topP,
        topK,
        frequencyPenalty,
        presencePenalty,
        stopSequences: userStopSequences,
        responseFormat,
        seed
      }) {
        var _a18;
        const type2 = mode.type;
        const warnings = [];
        if (topK != null) {
          warnings.push({
            type: "unsupported-setting",
            setting: "topK"
          });
        }
        if (responseFormat != null && responseFormat.type !== "text") {
          warnings.push({
            type: "unsupported-setting",
            setting: "responseFormat",
            details: "JSON response format is not supported."
          });
        }
        const {
          prompt: completionPrompt,
          stopSequences
        } = convertToOpenAICompletionPrompt({
          prompt,
          inputFormat
        });
        const stop = [...(stopSequences != null ? stopSequences : []), ...(userStopSequences != null ? userStopSequences : [])];
        const baseArgs = {
          model: this.modelId,
          echo: this.settings.echo,
          logit_bias: this.settings.logitBias,
          logprobs: typeof this.settings.logprobs === "number" ? this.settings.logprobs : typeof this.settings.logprobs === "boolean" ? this.settings.logprobs ? 0 : void 0 : void 0,
          suffix: this.settings.suffix,
          user: this.settings.user,
          max_tokens: maxTokens,
          temperature,
          top_p: topP,
          frequency_penalty: frequencyPenalty,
          presence_penalty: presencePenalty,
          seed,
          prompt: completionPrompt,
          stop: stop.length > 0 ? stop : void 0
        };
        switch (type2) {
          case "regular":
            {
              if ((_a18 = mode.tools) == null ? void 0 : _a18.length) {
                throw new UnsupportedFunctionalityError({
                  functionality: "tools"
                });
              }
              if (mode.toolChoice) {
                throw new UnsupportedFunctionalityError({
                  functionality: "toolChoice"
                });
              }
              return {
                args: baseArgs,
                warnings
              };
            }
          case "object-json":
            {
              throw new UnsupportedFunctionalityError({
                functionality: "object-json mode"
              });
            }
          case "object-tool":
            {
              throw new UnsupportedFunctionalityError({
                functionality: "object-tool mode"
              });
            }
          default:
            {
              const _exhaustiveCheck = type2;
              throw new Error(`Unsupported type: ${_exhaustiveCheck}`);
            }
        }
      }
      async doGenerate(options2) {
        const {
          args,
          warnings
        } = this.getArgs(options2);
        const {
          responseHeaders,
          value: response,
          rawValue: rawResponse
        } = await postJsonToApi({
          url: this.config.url({
            path: "/completions",
            modelId: this.modelId
          }),
          headers: combineHeaders(this.config.headers(), options2.headers),
          body: args,
          failedResponseHandler: openaiFailedResponseHandler,
          successfulResponseHandler: createJsonResponseHandler(openaiCompletionResponseSchema),
          abortSignal: options2.abortSignal,
          fetch: this.config.fetch
        });
        const {
          prompt: rawPrompt,
          ...rawSettings
        } = args;
        const choice = response.choices[0];
        return {
          text: choice.text,
          usage: {
            promptTokens: response.usage.prompt_tokens,
            completionTokens: response.usage.completion_tokens
          },
          finishReason: mapOpenAIFinishReason(choice.finish_reason),
          logprobs: mapOpenAICompletionLogProbs(choice.logprobs),
          rawCall: {
            rawPrompt,
            rawSettings
          },
          rawResponse: {
            headers: responseHeaders,
            body: rawResponse
          },
          response: getResponseMetadata(response),
          warnings,
          request: {}
        };
      }
      async doStream(options2) {
        const {
          args,
          warnings
        } = this.getArgs(options2);
        const body = {
          ...args,
          stream: true,
          stream_options: this.config.compatibility === "strict" ? {
            include_usage: true
          } : void 0
        };
        const {
          responseHeaders,
          value: response
        } = await postJsonToApi({
          url: this.config.url({
            path: "/completions",
            modelId: this.modelId
          }),
          headers: combineHeaders(this.config.headers(), options2.headers),
          body,
          failedResponseHandler: openaiFailedResponseHandler,
          successfulResponseHandler: createEventSourceResponseHandler(openaiCompletionChunkSchema),
          abortSignal: options2.abortSignal,
          fetch: this.config.fetch
        });
        const {
          prompt: rawPrompt,
          ...rawSettings
        } = args;
        let finishReason = "unknown";
        let usage = {
          promptTokens: Number.NaN,
          completionTokens: Number.NaN
        };
        let logprobs;
        let isFirstChunk = true;
        return {
          stream: response.pipeThrough(new TransformStream({
            transform(chunk, controller) {
              if (!chunk.success) {
                finishReason = "error";
                controller.enqueue({
                  type: "error",
                  error: chunk.error
                });
                return;
              }
              const value = chunk.value;
              if ("error" in value) {
                finishReason = "error";
                controller.enqueue({
                  type: "error",
                  error: value.error
                });
                return;
              }
              if (isFirstChunk) {
                isFirstChunk = false;
                controller.enqueue({
                  type: "response-metadata",
                  ...getResponseMetadata(value)
                });
              }
              if (value.usage != null) {
                usage = {
                  promptTokens: value.usage.prompt_tokens,
                  completionTokens: value.usage.completion_tokens
                };
              }
              const choice = value.choices[0];
              if ((choice == null ? void 0 : choice.finish_reason) != null) {
                finishReason = mapOpenAIFinishReason(choice.finish_reason);
              }
              if ((choice == null ? void 0 : choice.text) != null) {
                controller.enqueue({
                  type: "text-delta",
                  textDelta: choice.text
                });
              }
              const mappedLogprobs = mapOpenAICompletionLogProbs(choice == null ? void 0 : choice.logprobs);
              if (mappedLogprobs == null ? void 0 : mappedLogprobs.length) {
                if (logprobs === void 0) logprobs = [];
                logprobs.push(...mappedLogprobs);
              }
            },
            flush(controller) {
              controller.enqueue({
                type: "finish",
                finishReason,
                logprobs,
                usage
              });
            }
          })),
          rawCall: {
            rawPrompt,
            rawSettings
          },
          rawResponse: {
            headers: responseHeaders
          },
          warnings,
          request: {}
        };
      }
    };
    openaiCompletionResponseSchema = external_exports.object({
      id: external_exports.string().nullish(),
      created: external_exports.number().nullish(),
      model: external_exports.string().nullish(),
      choices: external_exports.array(external_exports.object({
        text: external_exports.string(),
        finish_reason: external_exports.string(),
        logprobs: external_exports.object({
          tokens: external_exports.array(external_exports.string()),
          token_logprobs: external_exports.array(external_exports.number()),
          top_logprobs: external_exports.array(external_exports.record(external_exports.string(), external_exports.number())).nullable()
        }).nullish()
      })),
      usage: external_exports.object({
        prompt_tokens: external_exports.number(),
        completion_tokens: external_exports.number()
      })
    });
    openaiCompletionChunkSchema = external_exports.union([external_exports.object({
      id: external_exports.string().nullish(),
      created: external_exports.number().nullish(),
      model: external_exports.string().nullish(),
      choices: external_exports.array(external_exports.object({
        text: external_exports.string(),
        finish_reason: external_exports.string().nullish(),
        index: external_exports.number(),
        logprobs: external_exports.object({
          tokens: external_exports.array(external_exports.string()),
          token_logprobs: external_exports.array(external_exports.number()),
          top_logprobs: external_exports.array(external_exports.record(external_exports.string(), external_exports.number())).nullable()
        }).nullish()
      })),
      usage: external_exports.object({
        prompt_tokens: external_exports.number(),
        completion_tokens: external_exports.number()
      }).nullish()
    }), openaiErrorDataSchema]);
    OpenAIEmbeddingModel = class {
      constructor(modelId, settings, config2) {
        this.specificationVersion = "v1";
        this.modelId = modelId;
        this.settings = settings;
        this.config = config2;
      }
      get provider() {
        return this.config.provider;
      }
      get maxEmbeddingsPerCall() {
        var _a18;
        return (_a18 = this.settings.maxEmbeddingsPerCall) != null ? _a18 : 2048;
      }
      get supportsParallelCalls() {
        var _a18;
        return (_a18 = this.settings.supportsParallelCalls) != null ? _a18 : true;
      }
      async doEmbed({
        values,
        headers,
        abortSignal
      }) {
        if (values.length > this.maxEmbeddingsPerCall) {
          throw new TooManyEmbeddingValuesForCallError({
            provider: this.provider,
            modelId: this.modelId,
            maxEmbeddingsPerCall: this.maxEmbeddingsPerCall,
            values
          });
        }
        const {
          responseHeaders,
          value: response
        } = await postJsonToApi({
          url: this.config.url({
            path: "/embeddings",
            modelId: this.modelId
          }),
          headers: combineHeaders(this.config.headers(), headers),
          body: {
            model: this.modelId,
            input: values,
            encoding_format: "float",
            dimensions: this.settings.dimensions,
            user: this.settings.user
          },
          failedResponseHandler: openaiFailedResponseHandler,
          successfulResponseHandler: createJsonResponseHandler(openaiTextEmbeddingResponseSchema),
          abortSignal,
          fetch: this.config.fetch
        });
        return {
          embeddings: response.data.map(item => item.embedding),
          usage: response.usage ? {
            tokens: response.usage.prompt_tokens
          } : void 0,
          rawResponse: {
            headers: responseHeaders
          }
        };
      }
    };
    openaiTextEmbeddingResponseSchema = external_exports.object({
      data: external_exports.array(external_exports.object({
        embedding: external_exports.array(external_exports.number())
      })),
      usage: external_exports.object({
        prompt_tokens: external_exports.number()
      }).nullish()
    });
    modelMaxImagesPerCall = {
      "dall-e-3": 1,
      "dall-e-2": 10,
      "gpt-image-1": 10
    };
    hasDefaultResponseFormat = new Set(["gpt-image-1"]);
    OpenAIImageModel = class {
      constructor(modelId, settings, config2) {
        this.modelId = modelId;
        this.settings = settings;
        this.config = config2;
        this.specificationVersion = "v1";
      }
      get maxImagesPerCall() {
        var _a18, _b2;
        return (_b2 = (_a18 = this.settings.maxImagesPerCall) != null ? _a18 : modelMaxImagesPerCall[this.modelId]) != null ? _b2 : 1;
      }
      get provider() {
        return this.config.provider;
      }
      async doGenerate({
        prompt,
        n,
        size,
        aspectRatio,
        seed,
        providerOptions,
        headers,
        abortSignal
      }) {
        var _a18, _b2, _c, _d;
        const warnings = [];
        if (aspectRatio != null) {
          warnings.push({
            type: "unsupported-setting",
            setting: "aspectRatio",
            details: "This model does not support aspect ratio. Use `size` instead."
          });
        }
        if (seed != null) {
          warnings.push({
            type: "unsupported-setting",
            setting: "seed"
          });
        }
        const currentDate = (_c = (_b2 = (_a18 = this.config._internal) == null ? void 0 : _a18.currentDate) == null ? void 0 : _b2.call(_a18)) != null ? _c : new Date();
        const {
          value: response,
          responseHeaders
        } = await postJsonToApi({
          url: this.config.url({
            path: "/images/generations",
            modelId: this.modelId
          }),
          headers: combineHeaders(this.config.headers(), headers),
          body: {
            model: this.modelId,
            prompt,
            n,
            size,
            ...((_d = providerOptions.openai) != null ? _d : {}),
            ...(!hasDefaultResponseFormat.has(this.modelId) ? {
              response_format: "b64_json"
            } : {})
          },
          failedResponseHandler: openaiFailedResponseHandler,
          successfulResponseHandler: createJsonResponseHandler(openaiImageResponseSchema),
          abortSignal,
          fetch: this.config.fetch
        });
        return {
          images: response.data.map(item => item.b64_json),
          warnings,
          response: {
            timestamp: currentDate,
            modelId: this.modelId,
            headers: responseHeaders
          }
        };
      }
    };
    openaiImageResponseSchema = external_exports.object({
      data: external_exports.array(external_exports.object({
        b64_json: external_exports.string()
      }))
    });
    openAIProviderOptionsSchema = external_exports.object({
      include: external_exports.array(external_exports.string()).nullish(),
      language: external_exports.string().nullish(),
      prompt: external_exports.string().nullish(),
      temperature: external_exports.number().min(0).max(1).nullish().default(0),
      timestampGranularities: external_exports.array(external_exports.enum(["word", "segment"])).nullish().default(["segment"])
    });
    languageMap = {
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
    };
    OpenAITranscriptionModel = class {
      constructor(modelId, config2) {
        this.modelId = modelId;
        this.config = config2;
        this.specificationVersion = "v1";
      }
      get provider() {
        return this.config.provider;
      }
      getArgs({
        audio,
        mediaType,
        providerOptions
      }) {
        var _a18, _b2, _c, _d, _e2;
        const warnings = [];
        const openAIOptions = parseProviderOptions({
          provider: "openai",
          providerOptions,
          schema: openAIProviderOptionsSchema
        });
        const formData = new FormData();
        const blob = audio instanceof Uint8Array ? new Blob([audio]) : new Blob([convertBase64ToUint8Array(audio)]);
        formData.append("model", this.modelId);
        formData.append("file", new File([blob], "audio", {
          type: mediaType
        }));
        if (openAIOptions) {
          const transcriptionModelOptions = {
            include: (_a18 = openAIOptions.include) != null ? _a18 : void 0,
            language: (_b2 = openAIOptions.language) != null ? _b2 : void 0,
            prompt: (_c = openAIOptions.prompt) != null ? _c : void 0,
            temperature: (_d = openAIOptions.temperature) != null ? _d : void 0,
            timestamp_granularities: (_e2 = openAIOptions.timestampGranularities) != null ? _e2 : void 0
          };
          for (const key in transcriptionModelOptions) {
            const value = transcriptionModelOptions[key];
            if (value !== void 0) {
              formData.append(key, String(value));
            }
          }
        }
        return {
          formData,
          warnings
        };
      }
      async doGenerate(options2) {
        var _a18, _b2, _c, _d, _e2, _f;
        const currentDate = (_c = (_b2 = (_a18 = this.config._internal) == null ? void 0 : _a18.currentDate) == null ? void 0 : _b2.call(_a18)) != null ? _c : new Date();
        const {
          formData,
          warnings
        } = this.getArgs(options2);
        const {
          value: response,
          responseHeaders,
          rawValue: rawResponse
        } = await postFormDataToApi({
          url: this.config.url({
            path: "/audio/transcriptions",
            modelId: this.modelId
          }),
          headers: combineHeaders(this.config.headers(), options2.headers),
          formData,
          failedResponseHandler: openaiFailedResponseHandler,
          successfulResponseHandler: createJsonResponseHandler(openaiTranscriptionResponseSchema),
          abortSignal: options2.abortSignal,
          fetch: this.config.fetch
        });
        const language = response.language != null && response.language in languageMap ? languageMap[response.language] : void 0;
        return {
          text: response.text,
          segments: (_e2 = (_d = response.words) == null ? void 0 : _d.map(word => ({
            text: word.word,
            startSecond: word.start,
            endSecond: word.end
          }))) != null ? _e2 : [],
          language,
          durationInSeconds: (_f = response.duration) != null ? _f : void 0,
          warnings,
          response: {
            timestamp: currentDate,
            modelId: this.modelId,
            headers: responseHeaders,
            body: rawResponse
          }
        };
      }
    };
    openaiTranscriptionResponseSchema = external_exports.object({
      text: external_exports.string(),
      language: external_exports.string().nullish(),
      duration: external_exports.number().nullish(),
      words: external_exports.array(external_exports.object({
        word: external_exports.string(),
        start: external_exports.number(),
        end: external_exports.number()
      })).nullish()
    });