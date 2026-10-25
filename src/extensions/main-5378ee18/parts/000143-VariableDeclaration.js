const je = {
        textDelta: (e, t) => new X.Uq({
          messageStartedAtMs: t,
          message: {
            case: "textDelta",
            value: new X.PtE({
              text: e
            })
          }
        }),
        toolCallStarted: (e, t, r) => new X.Uq({
          messageStartedAtMs: t.startedAtMs,
          message: {
            case: "toolCallStarted",
            value: new X.xuG({
              callId: e,
              toolCall: t,
              modelCallId: r
            })
          }
        }),
        toolCallCompleted: (e, t, r) => new X.Uq({
          messageStartedAtMs: t.startedAtMs,
          message: {
            case: "toolCallCompleted",
            value: new X.LLS({
              callId: e,
              toolCall: t,
              modelCallId: r
            })
          }
        }),
        toolCallDelta: (e, t, r, n) => new X.Uq({
          messageStartedAtMs: n,
          message: {
            case: "toolCallDelta",
            value: new X.I0n({
              callId: e,
              toolCallDelta: t,
              modelCallId: r
            })
          }
        }),
        thinkingDelta: (e, t, r) => new X.Uq({
          messageStartedAtMs: r,
          message: {
            case: "thinkingDelta",
            value: new X.cHB({
              text: e,
              thinkingStyle: t
            })
          }
        }),
        thinkingCompleted: (e, t) => new X.Uq({
          messageStartedAtMs: t,
          message: {
            case: "thinkingCompleted",
            value: new X.tr3({
              thinkingDurationMs: e
            })
          }
        }),
        userMessageAppended: e => new X.Uq({
          messageStartedAtMs: e.startedAtMs,
          message: {
            case: "userMessageAppended",
            value: new X.v$T({
              userMessage: e
            })
          }
        }),
        partialToolCall: (e, t, r) => new X.Uq({
          messageStartedAtMs: t.startedAtMs,
          message: {
            case: "partialToolCall",
            value: new X.fxF({
              callId: e,
              toolCall: t,
              modelCallId: r
            })
          }
        }),
        tokenDelta: e => new X.Uq({
          message: {
            case: "tokenDelta",
            value: new X.Fyz({
              tokens: e
            })
          }
        }),
        summary: e => new X.Uq({
          message: {
            case: "summary",
            value: new X.ECk({
              summary: e
            })
          }
        }),
        summaryStarted: () => new X.Uq({
          message: {
            case: "summaryStarted",
            value: new X.lWT()
          }
        }),
        heartbeat: () => new X.Uq({
          message: {
            case: "heartbeat",
            value: new X.ih1()
          }
        }),
        summaryCompleted: (e, t) => new X.Uq({
          message: {
            case: "summaryCompleted",
            value: new X.ZM9({
              hookMessage: e,
              failed: t
            })
          }
        }),
        shellOutputDelta: e => new X.Uq({
          message: {
            case: "shellOutputDelta",
            value: new X.Nn_({
              event: e
            })
          }
        }),
        turnEnded: (e, t) => new X.Uq({
          message: {
            case: "turnEnded",
            value: new X.lJj({
              ...(e ? {
                inputTokens: BigInt(e.inputTokens),
                outputTokens: BigInt(e.outputTokens),
                cacheReadTokens: BigInt(e.cacheReadTokens),
                cacheWriteTokens: BigInt(e.cacheWriteTokens),
                reasoningTokens: BigInt(e.reasoningTokens ?? 0)
              } : {}),
              ...(void 0 !== t ? {
                endedAtMs: t
              } : {})
            })
          }
        }),
        stepStarted: e => new X.Uq({
          message: {
            case: "stepStarted",
            value: new X.dwJ({
              stepId: BigInt(e)
            })
          }
        }),
        toolRequestsListed: e => new X.Uq({
          message: {
            case: "toolRequestsListed",
            value: new X.BU$({
              callCount: Math.max(0, e)
            })
          }
        }),
        stepCompleted: (e, t) => new X.Uq({
          message: {
            case: "stepCompleted",
            value: new X.Lrv({
              stepId: BigInt(e),
              stepDurationMs: BigInt(t)
            })
          }
        }),
        activeBranchChange: (e, t) => new X.Uq({
          message: {
            case: "activeBranchChange",
            value: new X.PSN({
              path: e,
              branchName: t
            })
          }
        }),
        feedbackRequest: (e, t, r, n = [], o = {}) => new X.Uq({
          message: {
            case: "feedbackRequest",
            value: new X.apn({
              requestId: e,
              canonicalModelName: t,
              categories: [...r],
              categoryGroups: [...n],
              title: o.title,
              negativeTitle: o.negativeTitle,
              commentPlaceholder: o.commentPlaceholder
            })
          }
        })
      };
      class Je extends Error {
        constructor(e, t = {}) {
          super(e), this.name = "InteractionListenerStreamClosedError", this.cause = t.cause, Object.setPrototypeOf(this, new.target.prototype);
        }
      }
      Je.telemetryName = "InteractionListenerStreamClosedError";
      var ze = r(90028),
        He = r(48170),
        We = r(16821),
        Ge = r(70682),
        Ye = r(337),
        Ve = r(32325);
      class Ke extends Error {
        constructor(e) {
          super(`Deferred interaction response requested for query ${e.id} (${e.query.case ?? "unknown"})`), this.query = e, this.name = "DeferredInteractionResponseError", Object.setPrototypeOf(this, new.target.prototype);
        }
      }
      async function Ze(e, t, r) {
        const n = await e.query(t, new X.Pd7({
          query: {
            case: "webSearchRequestQuery",
            value: new Ve.KL({
              args: r
            })
          }
        }));
        if ("webSearchRequestResponse" !== n.result.case || !n.result.value) throw new Error(`Unexpected response for web search query: ${n.result.case}`);
        return n.result.value;
      }
      const Xe = {
        webSearchApproved: e => new X.Y5({
          id: e,
          result: {
            case: "webSearchRequestResponse",
            value: new Ve.lI({
              result: {
                case: "approved",
                value: new Ve.XJ()
              }
            })
          }
        }),
        webSearchRejected: (e, t) => new X.Y5({
          id: e,
          result: {
            case: "webSearchRequestResponse",
            value: new Ve.lI({
              result: {
                case: "rejected",
                value: new Ve.yc({
                  reason: t ?? ""
                })
              }
            })
          }
        }),
        webFetchApproved: e => new X.Y5({
          id: e,
          result: {
            case: "webFetchRequestResponse",
            value: new Ye.fS({
              result: {
                case: "approved",
                value: new Ye.Hs()
              }
            })
          }
        }),
        webFetchRejected: (e, t) => new X.Y5({
          id: e,
          result: {
            case: "webFetchRequestResponse",
            value: new Ye.fS({
              result: {
                case: "rejected",
                value: new Ye.m$({
                  reason: t ?? ""
                })
              }
            })
          }
        }),
        askQuestion: (e, t) => new X.Y5({
          id: e,
          result: {
            case: "askQuestionInteractionResponse",
            value: new X.zT({
              result: t
            })
          }
        }),
        switchModeApproved: e => new X.Y5({
          id: e,
          result: {
            case: "switchModeRequestResponse",
            value: new Ge.w$({
              result: {
                case: "approved",
                value: new Ge.q5()
              }
            })
          }
        }),
        switchModeRejected: (e, t) => new X.Y5({
          id: e,
          result: {
            case: "switchModeRequestResponse",
            value: new Ge.w$({
              result: {
                case: "rejected",
                value: new Ge.rA({
                  reason: t ?? ""
                })
              }
            })
          }
        }),
        createPlan: (e, t) => new X.Y5({
          id: e,
          result: {
            case: "createPlanRequestResponse",
            value: new He.gz({
              result: t
            })
          }
        }),
        setupVmEnvironment: (e, t) => new X.Y5({
          id: e,
          result: {
            case: "setupVmEnvironmentResult",
            value: t
          }
        }),
        replaceEnv: (e, t) => new X.Y5({
          id: e,
          result: {
            case: "replaceEnvResult",
            value: t
          }
        }),
        prManagement: (e, t) => new X.Y5({
          id: e,
          result: {
            case: "prManagementResult",
            value: t
          }
        }),
        mcpAuthApproved: e => new X.Y5({
          id: e,
          result: {
            case: "mcpAuthRequestResponse",
            value: new We.h({
              result: {
                case: "approved",
                value: new We.D5()
              }
            })
          }
        }),
        mcpAuthRejected: (e, t) => new X.Y5({
          id: e,
          result: {
            case: "mcpAuthRequestResponse",
            value: new We.h({
              result: {
                case: "rejected",
                value: new We.OI({
                  reason: t ?? "Authentication was rejected"
                })
              }
            })
          }
        }),
        connectScmApproved: e => new X.Y5({
          id: e,
          result: {
            case: "connectScmRequestResponse",
            value: new ze.qG({
              result: {
                case: "approved",
                value: new ze.O9()
              }
            })
          }
        }),
        connectScmRejected: (e, t) => new X.Y5({
          id: e,
          result: {
            case: "connectScmRequestResponse",
            value: new ze.qG({
              result: {
                case: "rejected",
                value: new ze.lB({
                  reason: t ?? "Connecting GitHub was skipped"
                })
              }
            })
          }
        }),
        connectScmFailed: (e, t) => new X.Y5({
          id: e,
          result: {
            case: "connectScmRequestResponse",
            value: new ze.qG({
              result: {
                case: "failed",
                value: new ze.ik({
                  error: t ?? "Failed to connect GitHub"
                })
              }
            })
          }
        }),
        generateImageApproved: (e, t) => new X.Y5({
          id: e,
          result: {
            case: "generateImageRequestResponse",
            value: new F.vW({
              result: {
                case: "approved",
                value: new F.l3({
                  description: t ?? ""
                })
              }
            })
          }
        }),
        generateImageRejected: (e, t) => new X.Y5({
          id: e,
          result: {
            case: "generateImageRequestResponse",
            value: new F.vW({
              result: {
                case: "rejected",
                value: new F.Uq({
                  reason: t ?? ""
                })
              }
            })
          }
        })
      };
      var Qe = r(76222),
        et = r(13807);
      const tt = new TextDecoder(),
        rt = new TextEncoder();
      const nt = new class {
        serialize(e) {
          return rt.encode(e);
        }
        deserialize(e) {
          return tt.decode(e);
        }
        getBlobType() {
          return {
            kind: "string"
          };
        }
      }();
      class ot {
        constructor(e) {
          this.proto = e;
        }
        serialize(e) {
          return e.toBinary();
        }
        deserialize(e) {
          return this.proto.fromBinary(e);
        }
        getBlobType() {
          return {
            kind: "proto",
            typeName: this.proto.typeName
          };
        }
      }
      const st = Array.from({
        length: 256
      }, (e, t) => t.toString(16).padStart(2, "0"));
      function it(e) {
        if ("undefined" != typeof Buffer) return Buffer.from(e).toString("hex");
        let t = "";
        for (let r = 0; r < e.length; r++) t += st[e[r]];
        return t;
      }
      function at(e) {
        const t = e.trim().toLowerCase();
        if (t.length % 2 != 0) throw new Error("Invalid hex string length");
        const r = new Uint8Array(t.length / 2);
        for (let e = 0; e < t.length; e += 2) r[e / 2] = parseInt(t.slice(e, e + 2), 16);
        return r;
      }
      function lt(e, t) {
        return e.isBlobDurable?.(t) ?? !0;
      }
      function ct(e) {
        const t = e.buffer;
        return "undefined" != typeof SharedArrayBuffer && t instanceof SharedArrayBuffer ? new Uint8Array(e) : new Uint8Array(t, e.byteOffset, e.byteLength);
      }
      async function ut(e) {
        const t = await crypto.subtle.digest("SHA-256", ct(e));
        return new Uint8Array(t);
      }
      (0, et.v5)("agent_kv.in_memory.get_blob.duration_ms", {
        description: "Duration of InMemoryBlobStore getBlob operations in milliseconds"
      }), (0, et.v5)("agent_kv.in_memory.set_blob.duration_ms", {
        description: "Duration of InMemoryBlobStore setBlob operations in milliseconds"
      });
      var dt = r(37949);
      const pt = (0, dt.h)("@anysphere/agent-kv:subagent-states"),
        ht = (0, et.Pu)("agent_kv.subagent_state_ref.missing_blob", {
          description: "Subagent state refs whose blob was missing, counted per read until a checkpoint rewrites the ref. fallback=inline kept the entry saved beside the ref (usually a transcript-free summary), dropped omitted the subagent, superseded kept a newer in-memory state.",
          labelNames: ["reader", "fallback"]
        });
      function mt(e, t) {
        pt.warn(e, "Subagent state ref blob not found; restoring without its transcript", t), ht.increment(e, 1, {
          reader: t.reader,
          fallback: t.fallback
        });
      }
      const ft = ["default", "plan", "debug", "search"],
        gt = ["allowlist", "unrestricted", "auto-review"];
      new Set(ft);
      new Set(gt);
      new ot(Qe.kW), new ot(X.RGk), new ot(X.kJk), new ot(X.cmU), new ot(X.KRq), new ot(X.oIR), new ot(X.qKL);
      var yt = r(33002);
      const vt = (0, yt.cF)(Symbol("blob-read-kind"), void 0);
      function wt(e, t) {
        return e.get(vt) === t ? e : e.with(vt, t);
      }
      class bt extends Error {
        constructor(e, t) {
          super(`This conversation's data is missing and can't be restored. Start a new chat to continue.${function (e) {
            if (0 === e.length) return "";
            const t = e.slice(0, 3).map(e => e.slice(0, 12));
            return ` (${1 === e.length ? `missing blob ${t[0]}` : `${e.length} missing blobs: ${t.join(", ")}${e.length > t.length ? ", …" : ""}`})`;
          }(e)}`, void 0 !== t?.cause ? {
            cause: t.cause
          } : void 0), this.isUsageError = !0, this.isBlobNotFound = !0, this.name = "BlobNotFoundError", this.blobIdHexes = [...e];
        }
      }
      function _t(e) {
        return e instanceof Error && (e instanceof bt || !0 === e.isBlobNotFound || "BlobNotFoundError" === e.name);
      }
      function St(e) {
        let t = e;
        for (let e = 0; e < 10; e++) {
          if (null == t) return;
          if (_t(t)) return t;
          if ("object" != typeof t || !("cause" in t)) return;
          t = t.cause;
        }
      }
      function xt(e) {
        return void 0 !== St(e);
      }
      "function" == typeof SuppressedError && SuppressedError;
      (0, dt.h)("@anysphere/agent-kv"), (0, et.v5)("agent_kv.cached.get_blob.duration_ms", {
        description: "Duration of CachedBlobStore getBlob operations in milliseconds"
      }), (0, et.v5)("agent_kv.cached.set_blob.duration_ms", {
        description: "Duration of CachedBlobStore setBlob operations in milliseconds"
      }), (0, et.v5)("agent_kv.cached.flush.duration_ms", {
        description: "Duration of CachedBlobStore flush operations in milliseconds"
      }), (0, et.v5)("agent_kv.cached.cache_bytes", {
        description: "Resident bytes held in the CachedBlobStore in-memory cache, sampled on flush"
      }), (0, et.Pu)("agent_kv.cached.get_blob.results", {
        description: "Number of CachedBlobStore getBlob operations by cache result type",
        labelNames: ["cache_type"]
      }), (0, et.Pu)("agent_kv.nearby.decrypt_errors", {
        description: "Number of nearby blob reads that found ciphertext but failed to decrypt it (wrong encryption key)"
      });
      const kt = (0, et.Pu)("agent_kv.nearby.decrypt_fallback_success", {
          description: "Number of nearby blob reads where the primary encryption key failed but the fallback key decrypted the blob"
        }),
        Tt = (0, et.v5)("agent_kv.encrypted.get_blob.duration_ms", {
          description: "Duration of EncryptedBlobStore getBlob operations in milliseconds"
        }),
        Et = (0, et.v5)("agent_kv.encrypted.set_blob.duration_ms", {
          description: "Duration of EncryptedBlobStore setBlob operations in milliseconds"
        });
      class Ct extends Error {
        constructor(e) {
          super("Failed to decrypt nearby blob (encryption key mismatch)", {
            cause: e
          }), this.name = "NearbyBlobDecryptError";
        }
      }
      class It {
        constructor(e, t, r = null) {
          this.blobStore = e, this.encryptionKeyStr = t, this.fallbackDecryptKeyStr = r;
        }
        static async deriveKey(e) {
          const t = new TextEncoder().encode(e),
            r = await crypto.subtle.digest("SHA-256", t);
          return crypto.subtle.importKey("raw", r, {
            name: It.ALGORITHM,
            length: 256
          }, !0, ["encrypt", "decrypt"]);
        }
        async getEncryptionKey() {
          return void 0 === this.encryptionKey && (this.encryptionKey = await It.deriveKey(this.encryptionKeyStr)), this.encryptionKey;
        }
        async getFallbackDecryptKey() {
          return null === this.fallbackDecryptKeyStr ? null : (void 0 === this.fallbackDecryptKey && (this.fallbackDecryptKey = await It.deriveKey(this.fallbackDecryptKeyStr)), this.fallbackDecryptKey);
        }
        async getBlob(e, t) {
          const r = performance.now();
          try {
            const r = await this.blobStore.getBlob(e, t);
            if (void 0 === r) return;
            const n = r.slice(0, It.IV_LENGTH),
              o = r.slice(It.IV_LENGTH);
            let s;
            try {
              s = await crypto.subtle.decrypt({
                name: It.ALGORITHM,
                iv: n
              }, await this.getEncryptionKey(), o);
            } catch (t) {
              const r = await this.getFallbackDecryptKey();
              if (null === r) throw new Ct(t);
              try {
                s = await crypto.subtle.decrypt({
                  name: It.ALGORITHM,
                  iv: n
                }, r, o), kt.increment(e, 1);
              } catch {
                throw new Ct(t);
              }
            }
            return new Uint8Array(s);
          } finally {
            const t = performance.now() - r;
            Tt.histogram(e, t);
          }
        }
        async encryptBlob(e) {
          const t = crypto.getRandomValues(new Uint8Array(It.IV_LENGTH)),
            r = await crypto.subtle.encrypt({
              name: It.ALGORITHM,
              iv: t
            }, await this.getEncryptionKey(), ct(e)),
            n = new Uint8Array(t.length + r.byteLength);
          return n.set(t, 0), n.set(new Uint8Array(r), t.length), n;
        }
        async setBlob(e, t, r) {
          const n = performance.now();
          try {
            const n = await this.encryptBlob(r);
            await this.blobStore.setBlob(e, t, n);
          } finally {
            const t = performance.now() - n;
            Et.histogram(e, t);
          }
        }
        async setBlobLocallyOnly(e, t, r) {
          const n = performance.now();
          try {
            const n = await this.encryptBlob(r);
            await this.blobStore.setBlobLocallyOnly(e, t, n);
          } finally {
            const t = performance.now() - n;
            Et.histogram(e, t);
          }
        }
        async flush(e) {
          return await this.blobStore.flush(e);
        }
      }
      It.ALGORITHM = "AES-GCM", It.IV_LENGTH = 12;
      "function" == typeof SuppressedError && SuppressedError;
      (0, dt.h)("ControlledKvManager");
      (0, et.v5)("agent_kv.controlled.get_blob.duration_ms", {
        description: "Duration of ControlledKvManager getBlob operations in milliseconds"
      }), (0, et.v5)("agent_kv.controlled.set_blob.duration_ms", {
        description: "Duration of ControlledKvManager setBlob operations in milliseconds"
      });
      "function" == typeof SuppressedError && SuppressedError;
      (0, dt.h)("@anysphere/agent-kv"), (0, et.v5)("agent_kv.writethrough.get_blob.duration_ms", {
        description: "Duration of WritethroughBlobStore getBlob operations in milliseconds"
      }), (0, et.v5)("agent_kv.writethrough.set_blob.duration_ms", {
        description: "Duration of WritethroughBlobStore setBlob operations in milliseconds"
      }), (0, et.v5)("agent_kv.writethrough.flush.duration_ms", {
        description: "Duration of WritethroughBlobStore flush operations in milliseconds"
      });
      const At = Symbol.for("anysphere.blobMetadataCallback");
      function Pt(e) {
        if (At in e) return e[At];
      }
      const Mt = (0, dt.h)("@anysphere/agent-kv:reference"),
        Rt = (0, et.Pu)("agent_kv.lazy_reference.cache_miss", {
          description: "Number of large or slow LazyReference cache misses that require loading and deserializing a blob",
          labelNames: ["blob_type"]
        }),
        Ot = (0, et.v5)("agent_kv.lazy_reference.deserialize_bytes", {
          description: "Blob byte size loaded on a large or slow LazyReference deserialize cache miss",
          labelNames: ["blob_type"]
        }),
        Dt = (0, et.v5)("agent_kv.lazy_reference.deserialize_ms", {
          description: "Time spent deserializing a blob on a large or slow LazyReference cache miss",
          labelNames: ["blob_type"]
        });
      class Nt {}
      class Ft {
        constructor(e, t, r) {
          this.serde = e, this.blobStore = t, this.lastWrittenValue = void 0, this.value = r;
        }
        get(e) {
          return Promise.resolve(this.value);
        }
        set(e) {
          this.value = e;
        }
        async writeToBlobStore(e) {
          const t = this.value;
          if (t instanceof Nt) return t.writeToBlobStore(e);
          if (t === this.lastWrittenValue?.value) return lt(this.blobStore, this.lastWrittenValue.blobId) || (await this.blobStore.setBlob(e, this.lastWrittenValue.blobId, this.lastWrittenValue.blobData)), this.lastWrittenValue.blobId;
          const r = void 0 !== this.serde.serializeAsync ? await this.serde.serializeAsync(t) : this.serde.serialize(t),
            n = await ut(r),
            o = Pt(this.blobStore),
            s = this.serde.getBlobType?.();
          return o && s && o({
            blobId: n,
            blobType: s
          }), await this.blobStore.setBlob(e, n, r), this.lastWrittenValue = {
            value: t,
            blobId: n,
            blobData: r
          }, n;
        }
      }
      class Lt {
        constructor(e, t, r) {
          this.serde = e, this.blobStore = t, this.blobId = r, this.valuePromise = void 0, this.lastWrittenValue = void 0, this.lastWrittenBlobData = void 0;
        }
        async get(e) {
          if (void 0 === this.valuePromise) {
            const t = function (e) {
                const t = e.getBlobType?.();
                if (void 0 === t) return "unknown";
                switch (t.kind) {
                  case "proto":
                    return t.typeName;
                  case "json":
                    return "json";
                  case "string":
                    return "string";
                  case "image":
                    return `image:${t.mimeType}`;
                  case "file":
                    return t.mimeType ? `file:${t.mimeType}` : "file";
                  default:
                    return t;
                }
              }(this.serde),
              r = function (e, t) {
                return void 0 === e.get(vt) ? e.with(vt, t) : e;
              }(e, "lazy_reference");
            this.valuePromise = this.blobStore.getBlob(r, this.blobId).then(r => {
              if (void 0 === r) throw new bt([it(this.blobId)]);
              const n = performance.now(),
                o = this.serde.deserialize(r);
              this.lastWrittenBlobData = r;
              const s = performance.now() - n;
              return (r.byteLength >= 524288 || s >= 100) && (Rt.increment(e, 1, {
                blob_type: t
              }), Ot.histogram(e, r.byteLength, {
                blob_type: t
              }), Dt.histogram(e, s, {
                blob_type: t
              }), Mt.warn(e, "Large lazy reference deserialize", {
                blobType: t,
                blobBytes: r.byteLength,
                deserializeDurationMs: s
              })), o;
            }), this.valuePromise.then(e => {
              this.lastWrittenValue = e;
            }, () => {});
          }
          return this.valuePromise;
        }
        set(e) {
          this.valuePromise = Promise.resolve(e);
        }
        async writeToBlobStore(e) {
          if (void 0 === this.valuePromise) return this.blobId;
          const t = await this.get(e);
          if (t instanceof Nt) return t.writeToBlobStore(e);
          if (t === this.lastWrittenValue) return void 0 === this.lastWrittenBlobData || lt(this.blobStore, this.blobId) || (await this.blobStore.setBlob(e, this.blobId, this.lastWrittenBlobData)), this.blobId;
          const r = void 0 !== this.serde.serializeAsync ? await this.serde.serializeAsync(t) : this.serde.serialize(t),
            n = await ut(r),
            o = Pt(this.blobStore),
            s = this.serde.getBlobType?.();
          return o && s && o({
            blobId: n,
            blobType: s
          }), await this.blobStore.setBlob(e, n, r), this.lastWrittenValue = t, this.lastWrittenBlobData = r, this.blobId = n, n;
        }
      }
      "function" == typeof SuppressedError && SuppressedError;
      (0, dt.h)("RetryBlobStore"), (0, et.Pu)("agent_kv.retry.retries", {
        description: "Number of RetryBlobStore retry attempts (one per re-issued operation, not counting the first try)",
        labelNames: ["operation", "outcome"]
      }), (0, et.v5)("agent_kv.retry.get_blob.duration_ms", {
        description: "Duration of RetryBlobStore getBlob operations in milliseconds"
      }), (0, et.v5)("agent_kv.retry.set_blob.duration_ms", {
        description: "Duration of RetryBlobStore setBlob operations in milliseconds"
      }), (0, et.v5)("agent_kv.retry.set_blob_locally_only.duration_ms", {
        description: "Duration of RetryBlobStore setBlobLocallyOnly operations in milliseconds"
      }), (0, et.v5)("agent_kv.retry.flush.duration_ms", {
        description: "Duration of RetryBlobStore flush operations in milliseconds"
      });
      var Ut;
      !function (e) {
        e.Background = "Background", e.BackgroundAndPersistIfCompleted = "BackgroundAndPersistIfCompleted", e.WaitForCompletion = "WaitForCompletion", e.WaitForCompletionIfStarted = "WaitForCompletionIfStarted";
      }(Ut || (Ut = {}));
      const Bt = {
        unusedTokensThresholdToStartBackgroundSummarization: void 0,
        unusedPercentTokensThresholdToStartBackgroundSummarization: void 0,
        unusedTokensThresholdToPersistBackgroundSummarization: void 0,
        unusedPercentTokensThresholdToPersistBackgroundSummarization: void 0
      };
      function $t(e, t) {
        return "number" == typeof e && Number.isSafeInteger(e) && Number.isFinite(t) && e > 0 && e < t;
      }
      function qt(e, t) {
        if (e <= 0) return;
        const r = [];
        return void 0 !== t.unusedTokensThresholdToStartBackgroundSummarization && r.push(e - t.unusedTokensThresholdToStartBackgroundSummarization), void 0 !== t.unusedPercentTokensThresholdToStartBackgroundSummarization && r.push(e * (1 - t.unusedPercentTokensThresholdToStartBackgroundSummarization)), $t(t.usedTokensThresholdToStartBackgroundSummarization, e) && r.push(t.usedTokensThresholdToStartBackgroundSummarization), 0 !== r.length ? Math.min(...r) : void 0;
      }
      function jt(e, t, r) {
        const n = qt(t, r);
        return void 0 !== n && e >= n;
      }
      function Jt(e, t, r) {
        const n = t - e;
        return jt(e, t, r) && (void 0 !== r.unusedTokensThresholdToPersistBackgroundSummarization && n <= r.unusedTokensThresholdToPersistBackgroundSummarization || void 0 !== r.unusedPercentTokensThresholdToPersistBackgroundSummarization && n / t <= r.unusedPercentTokensThresholdToPersistBackgroundSummarization || $t(r.usedTokensThresholdToPersistBackgroundSummarization, t) && e >= r.usedTokensThresholdToPersistBackgroundSummarization);
      }
      const zt = 0,
        Ht = 1,
        Wt = 2,
        Gt = 3,
        Yt = 4;
      var Vt;
      !function (e) {
        e.SAFE = "safe", e.CODE = "code", e.CREDENTIALS = "credentials", e.PATH = "path", e.PROVIDER_INFO = "provider_info", e.UNSPECIFIED = "unspecified";
      }(Vt || (Vt = {}));
      const Kt = [Vt.CODE, Vt.CREDENTIALS, Vt.PATH, Vt.PROVIDER_INFO, Vt.UNSPECIFIED];
      var Zt;
      function Xt(e, t, r) {
        if (r === Vt.SAFE) return !0;
        if (t === Zt.UNSAFE_ALWAYS_ALLOWED) return !0;
        if (r === Vt.CREDENTIALS || r === Vt.UNSPECIFIED) return !1;
        if (t !== Zt.STORAGE_FOR_TRAINING && t !== Zt.STORAGE_FOR_LOGGING && t !== Zt.STORAGE_FOR_USAGE) {
          throw new Error(`Unknown purpose: ${t}`);
        }
        switch (e) {
          case Ht:
          case zt:
            return !1;
          case Wt:
            if (t === Zt.STORAGE_FOR_LOGGING) return r === Vt.PATH || r === Vt.PROVIDER_INFO;
            if (t === Zt.STORAGE_FOR_TRAINING) return !1;
            if (t === Zt.STORAGE_FOR_USAGE) return !0;
            throw new Error(`Unknown purpose: ${t}`);
          case Gt:
          case Yt:
            return !0;
          default:
            throw new Error(`Unknown privacy mode: ${e}`);
        }
      }
      let Qt;
      function er(e, t) {
        return !1 !== e.enforceRedaction && (!0 === e.enforceRedaction || t === Vt.CREDENTIALS || t === Vt.UNSPECIFIED || e.privacyMode !== zt && (Qt?.() ?? !1));
      }
      function tr(e) {
        return "object" == typeof e && null !== e && "privacyMode" in e ? e : (t = e, void 0 !== r ? {
          privacyMode: t,
          enforceRedaction: r
        } : {
          privacyMode: t
        });
        var t, r;
      }
      function rr(e, t) {
        if (t === Vt.CREDENTIALS || t === Vt.UNSPECIFIED) return !0;
        if (t === Vt.SAFE) return !1;
        if (!Kt.includes(t)) return !1;
        switch (e) {
          case Gt:
          case Yt:
            return !1;
          case Ht:
          case Wt:
          case zt:
            return !0;
          default:
            return !0;
        }
      }
      function nr(e) {
        return `[redacted:${e}]`;
      }
      function or(e) {
        const {
          privacyMode: t,
          classification: r,
          fieldName: n,
          unredactedValue: o
        } = e;
        return er({
          privacyMode: t,
          enforceRedaction: e.enforceRedaction
        }, r) && rr(t, r) ? nr(n) : o;
      }
      var sr;
      !function (e) {
        e.STORAGE_FOR_TRAINING = "storage_for_training", e.STORAGE_FOR_LOGGING = "storage_for_logging", e.STORAGE_FOR_USAGE = "storage_for_usage", e.UNSAFE_ALWAYS_ALLOWED = "unsafe_always_allowed";
      }(Zt || (Zt = {}));
      const ir = "undefined" != typeof process && !1;
      const ar = "[PRIVACY REDACTION] unwrapping UNSPECIFIED field — classify this field",
        lr = "[PRIVACY REDACTION] unwrapping with PrivacyMode.UNSPECIFIED — resolve privacy mode",
        cr = "[PRIVACY REDACTION] logger not initialized — call setRedactionLogger() at process startup",
        ur = "[PRIVACY REDACTION] would have been redacted but enforceRedaction is false",
        dr = "[PRIVACY REDACTION] error logging violation",
        pr = "[PRIVACY REDACTION] implicit serialization of would-be-redacted field",
        hr = "[PRIVACY REDACTION] ERROR: Redaction via implicit serialization caught in test, please call unwrap() explicitly";
      function mr(e) {
        if (e.classification === Vt.UNSPECIFIED) try {
          gr?.info({
            redaction_field_name: e.fieldName,
            redaction_classification: e.classification
          }, ar);
        } catch (e) {
          console.error(dr, e);
        }
        if (e.privacyMode === zt) try {
          gr?.info({
            redaction_field_name: e.fieldName,
            redaction_classification: e.classification,
            redaction_privacy_mode: e.privacyMode
          }, lr);
        } catch (e) {
          console.error(dr, e);
        }
      }
      function fr(e) {
        if (void 0 === gr) console.error(cr);else try {
          gr.info({
            redaction_field_name: e.fieldName,
            redaction_classification: e.classification,
            redaction_privacy_mode: e.privacyMode,
            redaction_enforcement_skipped: !0
          }, ur);
        } catch (e) {
          console.error(dr, e);
        }
      }
      let gr;