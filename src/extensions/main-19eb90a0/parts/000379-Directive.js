"use strict";

      r.d(t, {
        uo: () => qr,
        D5: () => Rr,
        NT: () => Br,
        R1: () => $r,
        Uv: () => qn,
        YE: () => Fr,
        wm: () => Lr,
        QS: () => Nr,
        ud: () => Ln,
        Qt: () => jr,
        fk: () => Hr,
        HL: () => on,
        mf: () => Zr,
        xE: () => yn,
        Np: () => Ur,
        hU: () => Dr,
        sk: () => Jn,
        Gb: () => zr,
        cc: () => $n,
        sf: () => Nn,
        Af: () => Tr,
        Be: () => On,
        vc: () => Dn,
        Nf: () => Gr,
        tq: () => Tn
      });
      var n = r(29017),
        s = r(53742),
        o = r(30753),
        i = r(81958),
        a = r(32716),
        c = Object.defineProperty,
        l = (e, t) => {
          for (var r in t) c(e, r, {
            get: t[r],
            enumerable: !0
          });
        };
      function u(e, {
        contentType: t,
        dataStreamVersion: r
      }) {
        const n = new Headers(null != e ? e : {});
        return n.has("Content-Type") || n.set("Content-Type", t), void 0 !== r && n.set("X-Vercel-AI-Data-Stream", r), n;
      }
      function d(e, {
        contentType: t,
        dataStreamVersion: r
      }) {
        const n = {};
        if (null != e) for (const [t, r] of Object.entries(e)) n[t] = r;
        return null == n["Content-Type"] && (n["Content-Type"] = t), void 0 !== r && (n["X-Vercel-AI-Data-Stream"] = r), n;
      }
      function p({
        response: e,
        status: t,
        statusText: r,
        headers: n,
        stream: s
      }) {
        e.writeHead(null != t ? t : 200, r, n);
        const o = s.getReader();
        (async () => {
          try {
            for (;;) {
              const {
                done: t,
                value: r
              } = await o.read();
              if (t) break;
              e.write(r);
            }
          } catch (e) {
            throw e;
          } finally {
            e.end();
          }
        })();
      }
      var m,
        h = "AI_InvalidArgumentError",
        f = `vercel.ai.error.${h}`,
        g = Symbol.for(f),
        y = class extends n.bD {
          constructor({
            parameter: e,
            value: t,
            message: r
          }) {
            super({
              name: h,
              message: `Invalid argument for parameter ${e}: ${r}`
            }), this[m] = !0, this.parameter = e, this.value = t;
          }
          static isInstance(e) {
            return n.bD.hasMarker(e, f);
          }
        };
      m = g;
      var w,
        v = "AI_RetryError",
        _ = `vercel.ai.error.${v}`,
        b = Symbol.for(_),
        S = class extends n.bD {
          constructor({
            message: e,
            reason: t,
            errors: r
          }) {
            super({
              name: v,
              message: e
            }), this[w] = !0, this.reason = t, this.errors = r, this.lastError = r[r.length - 1];
          }
          static isInstance(e) {
            return n.bD.hasMarker(e, _);
          }
        };
      w = b;
      var k = ({
        maxRetries: e = 2,
        initialDelayInMs: t = 2e3,
        backoffFactor: r = 2
      } = {}) => async n => I(n, {
        maxRetries: e,
        delayInMs: t,
        backoffFactor: r
      });
      async function I(e, {
        maxRetries: t,
        delayInMs: r,
        backoffFactor: o
      }, i = []) {
        try {
          return await e();
        } catch (a) {
          if ((0, s.zf)(a)) throw a;
          if (0 === t) throw a;
          const c = (0, s.u1)(a),
            l = [...i, a],
            u = l.length;
          if (u > t) throw new S({
            message: `Failed after ${u} attempts. Last error: ${c}`,
            reason: "maxRetriesExceeded",
            errors: l
          });
          if (a instanceof Error && n.hL.isInstance(a) && !0 === a.isRetryable && u <= t) return await (0, s.cb)(r), I(e, {
            maxRetries: t,
            delayInMs: o * r,
            backoffFactor: o
          }, l);
          if (1 === u) throw a;
          throw new S({
            message: `Failed after ${u} attempts with non-retryable error: '${c}'`,
            reason: "errorNotRetryable",
            errors: l
          });
        }
      }
      function x({
        maxRetries: e
      }) {
        if (null != e) {
          if (!Number.isInteger(e)) throw new y({
            parameter: "maxRetries",
            value: e,
            message: "maxRetries must be an integer"
          });
          if (e < 0) throw new y({
            parameter: "maxRetries",
            value: e,
            message: "maxRetries must be >= 0"
          });
        }
        const t = null != e ? e : 2;
        return {
          maxRetries: t,
          retry: k({
            maxRetries: t
          })
        };
      }
      function E({
        operationId: e,
        telemetry: t
      }) {
        return {
          "operation.name": `${e}${null != (null == t ? void 0 : t.functionId) ? ` ${t.functionId}` : ""}`,
          "resource.name": null == t ? void 0 : t.functionId,
          "ai.operationId": e,
          "ai.telemetry.functionId": null == t ? void 0 : t.functionId
        };
      }
      function C({
        model: e,
        settings: t,
        telemetry: r,
        headers: n
      }) {
        var s;
        return {
          "ai.model.provider": e.provider,
          "ai.model.id": e.modelId,
          ...Object.entries(t).reduce((e, [t, r]) => (e[`ai.settings.${t}`] = r, e), {}),
          ...Object.entries(null != (s = null == r ? void 0 : r.metadata) ? s : {}).reduce((e, [t, r]) => (e[`ai.telemetry.metadata.${t}`] = r, e), {}),
          ...Object.entries(null != n ? n : {}).reduce((e, [t, r]) => (void 0 !== r && (e[`ai.request.headers.${t}`] = r), e), {})
        };
      }
      var T = {
          startSpan: () => P,
          startActiveSpan: (e, t, r, n) => "function" == typeof t ? t(P) : "function" == typeof r ? r(P) : "function" == typeof n ? n(P) : void 0
        },
        P = {
          spanContext: () => A,
          setAttribute() {
            return this;
          },
          setAttributes() {
            return this;
          },
          addEvent() {
            return this;
          },
          addLink() {
            return this;
          },
          addLinks() {
            return this;
          },
          setStatus() {
            return this;
          },
          updateName() {
            return this;
          },
          end() {
            return this;
          },
          isRecording: () => !1,
          recordException() {
            return this;
          }
        },
        A = {
          traceId: "",
          spanId: "",
          traceFlags: 0
        };
      function J({
        isEnabled: e = !1,
        tracer: t
      } = {}) {
        return e ? t || o.uP.getTracer("ai") : T;
      }
      function R({
        name: e,
        tracer: t,
        attributes: r,
        fn: n,
        endWhenDone: s = !0
      }) {
        return t.startActiveSpan(e, {
          attributes: r
        }, async e => {
          try {
            const t = await n(e);
            return s && e.end(), t;
          } catch (t) {
            try {
              t instanceof Error ? (e.recordException({
                name: t.name,
                message: t.message,
                stack: t.stack
              }), e.setStatus({
                code: o.sY.ERROR,
                message: t.message
              })) : e.setStatus({
                code: o.sY.ERROR
              });
            } finally {
              e.end();
            }
            throw t;
          }
        });
      }
      function B({
        telemetry: e,
        attributes: t
      }) {
        return !0 !== (null == e ? void 0 : e.isEnabled) ? {} : Object.entries(t).reduce((t, [r, n]) => {
          if (void 0 === n) return t;
          if ("object" == typeof n && "input" in n && "function" == typeof n.input) {
            if (!1 === (null == e ? void 0 : e.recordInputs)) return t;
            const s = n.input();
            return void 0 === s ? t : {
              ...t,
              [r]: s
            };
          }
          if ("object" == typeof n && "output" in n && "function" == typeof n.output) {
            if (!1 === (null == e ? void 0 : e.recordOutputs)) return t;
            const s = n.output();
            return void 0 === s ? t : {
              ...t,
              [r]: s
            };
          }
          return {
            ...t,
            [r]: n
          };
        }, {});
      }
      var M,
        q = "AI_NoImageGeneratedError",
        O = `vercel.ai.error.${q}`,
        D = Symbol.for(O);
      n.bD;
      M = D;
      var N = class {
          constructor({
            data: e,
            mimeType: t
          }) {
            const r = e instanceof Uint8Array;
            this.base64Data = r ? void 0 : e, this.uint8ArrayData = r ? e : void 0, this.mimeType = t;
          }
          get base64() {
            return null == this.base64Data && (this.base64Data = (0, s.n_)(this.uint8ArrayData)), this.base64Data;
          }
          get uint8Array() {
            return null == this.uint8ArrayData && (this.uint8ArrayData = (0, s.Z9)(this.base64Data)), this.uint8ArrayData;
          }
        },
        U = class extends N {
          constructor(e) {
            super(e), this.type = "file";
          }
        },
        F = [{
          mimeType: "image/gif",
          bytesPrefix: [71, 73, 70],
          base64Prefix: "R0lG"
        }, {
          mimeType: "image/png",
          bytesPrefix: [137, 80, 78, 71],
          base64Prefix: "iVBORw"
        }, {
          mimeType: "image/jpeg",
          bytesPrefix: [255, 216],
          base64Prefix: "/9j/"
        }, {
          mimeType: "image/webp",
          bytesPrefix: [82, 73, 70, 70],
          base64Prefix: "UklGRg"
        }, {
          mimeType: "image/bmp",
          bytesPrefix: [66, 77],
          base64Prefix: "Qk"
        }, {
          mimeType: "image/tiff",
          bytesPrefix: [73, 73, 42, 0],
          base64Prefix: "SUkqAA"
        }, {
          mimeType: "image/tiff",
          bytesPrefix: [77, 77, 0, 42],
          base64Prefix: "TU0AKg"
        }, {
          mimeType: "image/avif",
          bytesPrefix: [0, 0, 0, 32, 102, 116, 121, 112, 97, 118, 105, 102],
          base64Prefix: "AAAAIGZ0eXBhdmlm"
        }, {
          mimeType: "image/heic",
          bytesPrefix: [0, 0, 0, 32, 102, 116, 121, 112, 104, 101, 105, 99],
          base64Prefix: "AAAAIGZ0eXBoZWlj"
        }];
      function $(e) {
        return "string" == typeof e && e.startsWith("SUQz") || "string" != typeof e && e.length > 10 && 73 === e[0] && 68 === e[1] && 51 === e[2] ? (e => {
          const t = "string" == typeof e ? (0, s.Z9)(e) : e,
            r = (127 & t[6]) << 21 | (127 & t[7]) << 14 | (127 & t[8]) << 7 | 127 & t[9];
          return t.slice(r + 10);
        })(e) : e;
      }
      function L({
        data: e,
        signatures: t
      }) {
        const r = $(e);
        for (const e of t) if ("string" == typeof r ? r.startsWith(e.base64Prefix) : r.length >= e.bytesPrefix.length && e.bytesPrefix.every((e, t) => r[t] === e)) return e.mimeType;
      }
      var j,
        G = "AI_NoObjectGeneratedError",
        z = `vercel.ai.error.${G}`,
        H = Symbol.for(z),
        W = class extends n.bD {
          constructor({
            message: e = "No object generated.",
            cause: t,
            text: r,
            response: n,
            usage: s,
            finishReason: o
          }) {
            super({
              name: G,
              message: e,
              cause: t
            }), this[j] = !0, this.text = r, this.response = n, this.usage = s, this.finishReason = o;
          }
          static isInstance(e) {
            return n.bD.hasMarker(e, z);
          }
        };
      j = H;
      var K,
        V = "AI_DownloadError",
        Y = `vercel.ai.error.${V}`,
        Z = Symbol.for(Y),
        Q = class extends n.bD {
          constructor({
            url: e,
            statusCode: t,
            statusText: r,
            cause: n,
            message: s = null == n ? `Failed to download ${e}: ${t} ${r}` : `Failed to download ${e}: ${n}`
          }) {
            super({
              name: V,
              message: s,
              cause: n
            }), this[K] = !0, this.url = e, this.statusCode = t, this.statusText = r;
          }
          static isInstance(e) {
            return n.bD.hasMarker(e, Y);
          }
        };
      async function X({
        url: e
      }) {
        var t;
        const r = e.toString();
        try {
          const e = await fetch(r);
          if (!e.ok) throw new Q({
            url: r,
            statusCode: e.status,
            statusText: e.statusText
          });
          return {
            data: new Uint8Array(await e.arrayBuffer()),
            mimeType: null != (t = e.headers.get("content-type")) ? t : void 0
          };
        } catch (e) {
          if (Q.isInstance(e)) throw e;
          throw new Q({
            url: r,
            cause: e
          });
        }
      }
      K = Z;
      var ee,
        te = "AI_InvalidDataContentError",
        re = `vercel.ai.error.${te}`,
        ne = Symbol.for(re),
        se = class extends n.bD {
          constructor({
            content: e,
            cause: t,
            message: r = `Invalid data content. Expected a base64 string, Uint8Array, ArrayBuffer, or Buffer, but got ${typeof e}.`
          }) {
            super({
              name: te,
              message: r,
              cause: t
            }), this[ee] = !0, this.content = e;
          }
          static isInstance(e) {
            return n.bD.hasMarker(e, re);
          }
        };
      ee = ne;
      var oe = i.KC([i.Yj(), i.Nl(Uint8Array), i.Nl(ArrayBuffer), i.Ie(e => {
        var t, r;
        return null != (r = null == (t = globalThis.Buffer) ? void 0 : t.isBuffer(e)) && r;
      }, {
        message: "Must be a Buffer"
      })]);
      function ie(e) {
        return "string" == typeof e ? e : e instanceof ArrayBuffer ? (0, s.n_)(new Uint8Array(e)) : (0, s.n_)(e);
      }
      function ae(e) {
        if (e instanceof Uint8Array) return e;
        if ("string" == typeof e) try {
          return (0, s.Z9)(e);
        } catch (t) {
          throw new se({
            message: "Invalid data content. Content string is not a base64-encoded media.",
            content: e,
            cause: t
          });
        }
        if (e instanceof ArrayBuffer) return new Uint8Array(e);
        throw new se({
          content: e
        });
      }
      function ce(e) {
        try {
          return new TextDecoder().decode(e);
        } catch (e) {
          throw new Error("Error decoding Uint8Array to text");
        }
      }
      var le,
        ue = "AI_InvalidMessageRoleError",
        de = `vercel.ai.error.${ue}`,
        pe = Symbol.for(de),
        me = class extends n.bD {
          constructor({
            role: e,
            message: t = `Invalid message role: '${e}'. Must be one of: "system", "user", "assistant", "tool".`
          }) {
            super({
              name: ue,
              message: t
            }), this[le] = !0, this.role = e;
          }
          static isInstance(e) {
            return n.bD.hasMarker(e, de);
          }
        };
      async function he({
        prompt: e,
        modelSupportsImageUrls: t = !0,
        modelSupportsUrl: r = () => !1,
        downloadImplementation: n = X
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
                      l = e, c = ae(t);
                    } else {
                      const e = t[a.toString()];
                      e ? (c = e.data, null != l || (l = e.mimeType)) : c = a;
                    }
                  } else c = ae(a);
                  switch (u) {
                    case "image":
                      return c instanceof Uint8Array && (l = null != (n = L({
                        data: c,
                        signatures: F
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
                        data: c instanceof Uint8Array ? ie(c) : c,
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
                        data: e.data instanceof URL ? e.data : ie(e.data),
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
              throw new me({
                role: c
              });
          }
        }(e, s))];
      }
      function fe({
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
          if (!Number.isInteger(e)) throw new y({
            parameter: "maxTokens",
            value: e,
            message: "maxTokens must be an integer"
          });
          if (e < 1) throw new y({
            parameter: "maxTokens",
            value: e,
            message: "maxTokens must be >= 1"
          });
        }
        if (null != t && "number" != typeof t) throw new y({
          parameter: "temperature",
          value: t,
          message: "temperature must be a number"
        });
        if (null != r && "number" != typeof r) throw new y({
          parameter: "topP",
          value: r,
          message: "topP must be a number"
        });
        if (null != n && "number" != typeof n) throw new y({
          parameter: "topK",
          value: n,
          message: "topK must be a number"
        });
        if (null != s && "number" != typeof s) throw new y({
          parameter: "presencePenalty",
          value: s,
          message: "presencePenalty must be a number"
        });
        if (null != o && "number" != typeof o) throw new y({
          parameter: "frequencyPenalty",
          value: o,
          message: "frequencyPenalty must be a number"
        });
        if (null != a && !Number.isInteger(a)) throw new y({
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
      function ge(e) {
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
                  image: ae(t)
                });else if (null == (n = o.contentType) ? void 0 : n.startsWith("text/")) s.push({
                  type: "text",
                  text: ce(ae(t))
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
      le = pe;
      var ye,
        we = "AI_MessageConversionError",
        ve = `vercel.ai.error.${we}`,
        _e = Symbol.for(ve),
        be = class extends n.bD {
          constructor({
            originalMessage: e,
            message: t
          }) {
            super({
              name: we,
              message: t
            }), this[ye] = !0, this.originalMessage = e;
          }
          static isInstance(e) {
            return n.bD.hasMarker(e, ve);
          }
        };
      ye = _e;
      var Se = i.RZ(() => i.KC([i.ch(), i.Yj(), i.ai(), i.zM(), i.g1(i.Yj(), Se), i.YO(Se)])),
        ke = i.g1(i.Yj(), i.g1(i.Yj(), Se)),
        Ie = i.YO(i.KC([i.Ik({
          type: i.eu("text"),
          text: i.Yj()
        }), i.Ik({
          type: i.eu("image"),
          data: i.Yj(),
          mimeType: i.Yj().optional()
        })])),
        xe = i.Ik({
          type: i.eu("text"),
          text: i.Yj(),
          providerOptions: ke.optional(),
          experimental_providerMetadata: ke.optional()
        }),
        Ee = i.Ik({
          type: i.eu("image"),
          image: i.KC([oe, i.Nl(URL)]),
          mimeType: i.Yj().optional(),
          providerOptions: ke.optional(),
          experimental_providerMetadata: ke.optional()
        }),
        Ce = i.Ik({
          type: i.eu("file"),
          data: i.KC([oe, i.Nl(URL)]),
          filename: i.Yj().optional(),
          mimeType: i.Yj(),
          providerOptions: ke.optional(),
          experimental_providerMetadata: ke.optional()
        }),
        Te = i.Ik({
          type: i.eu("reasoning"),
          text: i.Yj(),
          providerOptions: ke.optional(),
          experimental_providerMetadata: ke.optional()
        }),
        Pe = i.Ik({
          type: i.eu("redacted-reasoning"),
          data: i.Yj(),
          providerOptions: ke.optional(),
          experimental_providerMetadata: ke.optional()
        }),
        Ae = i.Ik({
          type: i.eu("tool-call"),
          toolCallId: i.Yj(),
          toolName: i.Yj(),
          args: i.L5(),
          providerOptions: ke.optional(),
          experimental_providerMetadata: ke.optional()
        }),
        Je = i.Ik({
          type: i.eu("tool-result"),
          toolCallId: i.Yj(),
          toolName: i.Yj(),
          result: i.L5(),
          content: Ie.optional(),
          isError: i.zM().optional(),
          providerOptions: ke.optional(),
          experimental_providerMetadata: ke.optional()
        }),
        Re = i.Ik({
          role: i.eu("system"),
          content: i.Yj(),
          providerOptions: ke.optional(),
          experimental_providerMetadata: ke.optional()
        }),
        Be = i.Ik({
          role: i.eu("user"),
          content: i.KC([i.Yj(), i.YO(i.KC([xe, Ee, Ce]))]),
          providerOptions: ke.optional(),
          experimental_providerMetadata: ke.optional()
        }),
        Me = i.Ik({
          role: i.eu("assistant"),
          content: i.KC([i.Yj(), i.YO(i.KC([xe, Ce, Te, Pe, Ae]))]),
          providerOptions: ke.optional(),
          experimental_providerMetadata: ke.optional()
        }),
        qe = i.Ik({
          role: i.eu("tool"),
          content: i.YO(Je),
          providerOptions: ke.optional(),
          experimental_providerMetadata: ke.optional()
        }),
        Oe = i.KC([Re, Be, Me, qe]);