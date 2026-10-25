function MOe(e, t, r) {
        const n = e?.apiTypes ?? [],
          s = function (e) {
            if (e.includes("anthropic_messages") && !e.some(e => IOe.has(e))) return "anthropic_messages";
            return "openai_compatible";
          }(n),
          o = function (e) {
            if (e.includes("responses") || e.includes("openai_responses")) return "responses";
            if (e.includes("chat_completions") || e.includes("openai_chat")) return "chat_completions";
            return;
          }(n),
          i = void 0 !== e && e.modelId !== t ? e.modelId : void 0;
        return {
          apiType: s,
          contextLength: e?.contextLength,
          maxOutputTokens: e?.maxOutputTokens,
          longContextThresholdTokens: e?.longContextThresholdTokens,
          extendedCapabilitiesDetected: r,
          ...(void 0 !== o ? {
            openAICompatibleEndpoint: o
          } : {}),
          ...(void 0 !== i ? {
            remappedModelId: i
          } : {}),
          ...(void 0 !== e?.supportsVision ? {
            supportsVision: e.supportsVision
          } : {}),
          ...(void 0 !== e?.reasoningEffortValues ? {
            reasoningEffortValues: e.reasoningEffortValues
          } : {})
        };
      }
      function JOe(e, t) {
        return `${e.replace(/\/+$/u, "").replace(/\/chat\/completions$/u, "").replace(/\/responses$/u, "").replace(/\/images\/generations$/u, "").replace(/\/messages$/u, "")}${t}`;
      }
      const OOe = new Map(),
        BOe = new Map();
      function DOe(e, t) {
        OOe.set(e, t);
      }
      async function qOe(e) {
        const t = OOe.get(e.baseUrl);
        if (void 0 !== t) return t;
        const r = BOe.get(e.baseUrl);
        if (void 0 !== r) return r;
        const n = async function (e) {
          const t = void 0 !== e.timeoutMs ? new AbortController() : void 0,
            r = void 0 !== t ? setTimeout(() => t.abort(), e.timeoutMs) : void 0;
          try {
            const r = await async function (e, t) {
                if (void 0 !== t.apiKey || void 0 === t.apiKeyHelper) return e;
                return UJe(e, FJe(t.apiKeyHelper));
              }({
                method: "GET",
                headers: {
                  ...xOe(e),
                  ...(void 0 !== e.apiKey ? {
                    authorization: `Bearer ${e.apiKey}`
                  } : {})
                },
                ...(void 0 !== t ? {
                  signal: t.signal
                } : {})
              }, e),
              s = await (e.fetchImpl ?? lOe() ?? fetch)(JOe(e.baseUrl, "/models"), r);
            if (!s.ok) return;
            const o = await s.json();
            return null !== (n = o) && "object" == typeof n && !Array.isArray(n) && Array.isArray(o.data) ? o.data : void 0;
          } catch {
            return;
          } finally {
            void 0 !== r && clearTimeout(r);
          }
          var n;
        }(e).then(t => {
          const r = OOe.get(e.baseUrl);
          return void 0 !== r ? r : (void 0 !== t && OOe.set(e.baseUrl, t), t);
        }).finally(() => {
          BOe.delete(e.baseUrl);
        });
        return BOe.set(e.baseUrl, n), n;
      }
      async function NOe(e) {
        const t = await qOe({
          baseUrl: e.baseUrl,
          ...(void 0 !== e.apiKey ? {
            apiKey: e.apiKey
          } : {}),
          ...(void 0 !== e.apiKeyHelper ? {
            apiKeyHelper: e.apiKeyHelper
          } : {}),
          ...(void 0 !== e.userAgent ? {
            userAgent: e.userAgent
          } : {}),
          ...(void 0 !== e.customHeaders ? {
            customHeaders: e.customHeaders
          } : {}),
          ...(void 0 !== e.fetchImpl ? {
            fetchImpl: e.fetchImpl
          } : {}),
          timeoutMs: 2e3
        });
        if (void 0 === t) return;
        const r = HJe(t),
          n = function (e, t) {
            const r = zJe(e),
              n = r.map(e => ({
                id: e.id.trim()
              })),
              s = TJe(t, n);
            if (void 0 === s) return;
            const o = r.find(e => e.id.trim() === s);
            if (void 0 === o) return;
            return function (e, t) {
              return {
                modelId: t,
                apiTypes: e.api_types ?? [],
                contextLength: FOe(e.capabilities?.context_length),
                maxOutputTokens: FOe(e.capabilities?.max_output_tokens),
                longContextThresholdTokens: FOe(e.long_context_threshold_tokens),
                ...(void 0 !== e.capabilities?.supports_vision ? {
                  supportsVision: e.capabilities.supports_vision
                } : {}),
                ...(void 0 !== e.capabilities?.reasoning_effort ? {
                  reasoningEffortValues: [...e.capabilities.reasoning_effort]
                } : {})
              };
            }(o, s);
          }(t, e.modelId);
        return void 0 !== n ? {
          entry: n,
          extendedCapabilitiesDetected: r
        } : {
          extendedCapabilitiesDetected: r
        };
      }
      function FOe(e) {
        return "number" == typeof e && Number.isFinite(e) && e > 0 ? Math.floor(e) : void 0;
      }
      function UOe(e) {
        try {
          return new URL(e).pathname.replace(/\/+$/u, "").endsWith("/messages");
        } catch {
          return !1;
        }
      }
      const LOe = require("node:dns/promises");
      var $Oe = r(37067),
        jOe = r(44708);
      const GOe = new Set([301, 302, 303, 307, 308]);
      async function zOe(e, t) {
        let r = VOe(e);
        for (let e = 0;; e++) {
          if (e > 5) throw new Error("Too many redirects while fetching URL.");
          const s = await HOe(r, t);
          if (!GOe.has(s.statusCode)) return s;
          const o = (n = s.headers.location, Array.isArray(n) ? n[0] : n);
          if (void 0 === o) return s;
          r = WOe(r, o);
        }
        var n;
      }
      function WOe(e, t) {
        return VOe(new URL(t, e).toString());
      }
      async function HOe(e, t) {
        const r = await async function (e, t = LOe.lookup) {
            YOe(e);
            const r = XOe(e.hostname);
            if ("localhost" === r || r.endsWith(".localhost")) throw new Error(`Cannot fetch from localhost (${QOe(e)}) in local agent mode.`);
            if (YTe(r)) throw new Error(`Cannot fetch from private or loopback IP (${QOe(e)}) in local agent mode.`);
            if (0 !== (0, WTe.isIP)(r)) return;
            const n = await t(r, {
              all: !0,
              verbatim: !0
            });
            if (0 === n.length) throw new Error(`Could not resolve host (${QOe(e)}).`);
            const s = n.find(e => YTe(e.address));
            if (void 0 !== s) throw new Error(`Cannot fetch ${QOe(e)} because it resolves to a private or loopback IP (${s.address}).`);
            return function (e) {
              const t = e.find(e => 4 === e.family);
              if (void 0 !== t) return t;
              const r = e.find(e => 6 === e.family);
              if (void 0 !== r) return r;
              return e[0];
            }(n);
          }(e),
          n = "https:" === e.protocol ? jOe.request : $Oe.request,
          {
            connectHost: s,
            hostHeader: o,
            servername: i
          } = function (e, t) {
            const r = XOe(e.hostname);
            return {
              connectHost: t?.address ?? r,
              hostHeader: KOe(e),
              servername: r
            };
          }(e, r);
        return await new Promise((r, a) => {
          const c = {
            method: "GET",
            host: s,
            path: `${e.pathname}${e.search}`,
            timeout: 3e4,
            headers: {
              Accept: "text/html,application/xhtml+xml,application/xml,text/plain;q=0.9,*/*;q=0.8",
              Host: o,
              "User-Agent": kOe(t)
            }
          };
          "" !== e.port && (c.port = Number(e.port)), "https:" === e.protocol && (c.servername = i);
          const l = n(c, e => {
            const t = [];
            e.on("data", e => {
              t.push("string" == typeof e ? Buffer.from(e) : e);
            }), e.on("end", () => {
              r({
                statusCode: e.statusCode ?? 0,
                statusMessage: e.statusMessage ?? "",
                headers: e.headers,
                body: Buffer.concat(t)
              });
            }), e.on("error", a);
          });
          l.on("timeout", () => {
            l.destroy(new Error("WebFetch timed out after 30000ms."));
          }), l.on("error", a), l.end();
        });
      }
      function KOe(e) {
        const t = XOe(e.hostname);
        return 6 === (0, WTe.isIP)(t) ? "" !== e.port ? `[${t}]:${e.port}` : `[${t}]` : QOe(e);
      }
      function VOe(e) {
        let t;
        try {
          t = new URL(e);
        } catch {
          throw new Error("Invalid URL: must include http:// or https://.");
        }
        return YOe(t), t;
      }
      function YOe(e) {
        if ("http:" !== e.protocol && "https:" !== e.protocol) throw new Error(`Invalid URL protocol: ${e.protocol} (must be http or https).`);
      }
      function QOe(e) {
        const t = XOe(e.hostname);
        return e.port ? `${t}:${e.port}` : t;
      }
      function XOe(e) {
        const t = (e.startsWith("[") && e.endsWith("]") ? e.slice(1, -1) : e).toLowerCase();
        return t.endsWith(".") ? t.slice(0, -1) : t;
      }
      function ZOe(e, t) {
        return {
          model: "grok-imagine-image-2.0",
          prompt: e,
          n: 1,
          aspect_ratio: t ?? "1:1",
          resolution: "1k",
          response_format: "b64_json"
        };
      }
      function eBe(e) {
        return async (t, r) => {
          const n = await async function (e) {
              const t = await POe(e);
              return !0 === t.extendedCapabilitiesDetected ? "web_search" : "web_search_preview";
            }(e),
            s = await nBe(e, {
              path: "/responses",
              body: {
                model: e.modelId,
                input: `Search the web for the following query and return a concise answer with sources:\n${r.searchTerm}`,
                tools: [{
                  type: n
                }]
              }
            }),
            o = function (e) {
              if ("string" == typeof e.output_text) return e.output_text;
              return e.output?.flatMap(e => e.content ?? []).map(e => e.text ?? "").filter(Boolean).join("\n") ?? "";
            }(s);
          return {
            answer: "" === o ? void 0 : o,
            documents: sBe(s)
          };
        };
      }
      function tBe(e) {
        return async (t, r, n, s, o) => {
          if (void 0 !== s && s.length > 0) throw new Error("Reference images are not supported by the local OpenAI-compatible image service.");
          const i = await nBe(e, {
              path: "/images/generations",
              body: ZOe(r, o)
            }),
            a = i.data?.[0];
          if (void 0 !== a?.b64_json && "" !== a.b64_json) return {
            filePath: n ?? "generated-image.png",
            imageData: a.b64_json,
            mimeType: "image/png"
          };
          if (void 0 !== a?.url && "" !== a.url) {
            if (!1 === e.allowImageUrlFallback) throw new Error("Image provider response did not include inline image data.");
            const t = await zOe(a.url, e.userAgent);
            if (t.statusCode < 200 || t.statusCode >= 300) throw new Error(`Failed to download generated image: ${t.statusCode} ${t.statusMessage}`);
            const r = t.headers["content-type"];
            return {
              filePath: n ?? "generated-image.png",
              imageData: t.body.toString("base64"),
              mimeType: "string" == typeof r ? r.split(";", 1)[0] ?? "image/png" : "image/png"
            };
          }
          throw new Error("Image provider response did not include image data.");
        };
      }
      function rBe(e = {}) {
        return function (e = {}) {
          return async (t, r) => {
            try {
              const t = await zOe(r, e.userAgent);
              return t.statusCode < 200 || t.statusCode >= 300 ? {
                error: `${t.statusCode} ${t.statusMessage}`
              } : {
                content: t.body.toString("utf8")
              };
            } catch (e) {
              return {
                error: e instanceof Error ? e.message : String(e)
              };
            }
          };
        }(e);
      }
      async function nBe(e, t) {
        const r = await async function (e, t) {
            if (void 0 !== t.apiKey || void 0 === t.apiKeyHelper) return e;
            return UJe(e, FJe(t.apiKeyHelper));
          }({
            method: "POST",
            headers: {
              "content-type": "application/json",
              ...xOe(e),
              ...(void 0 !== e.apiKey ? {
                authorization: `Bearer ${e.apiKey}`
              } : {})
            },
            body: JSON.stringify(t.body)
          }, e),
          n = await (lOe() ?? fetch)(JOe(e.baseUrl, t.path), r),
          s = await n.text();
        if (!n.ok) throw new Error(`Provider request failed: ${n.status} ${n.statusText}\n${s}`);
        return JSON.parse(s);
      }
      function sBe(e) {
        const t = new Map();
        for (const r of e.output?.flatMap(e => e.content ?? []) ?? []) for (const e of r.annotations ?? []) void 0 !== e.url && "" !== e.url && t.set(e.url, {
          url: e.url,
          title: e.title ?? e.url,
          text: r.text ?? ""
        });
        return [...t.values()];
      }
      var oBe = r(16317),
        iBe = r(20181);
      var aBe = "undefined" != typeof Buffer && Buffer.from ? function (e) {
        return Buffer.from(e, "utf8");
      } : e => {
        const t = ((e, t) => {
          if ("string" != typeof e) throw new TypeError(`The "input" argument must be of type string. Received type ${typeof e} (${e})`);
          return t ? iBe.Buffer.from(e, t) : iBe.Buffer.from(e);
        })(e, "utf8");
        return new Uint8Array(t.buffer, t.byteOffset, t.byteLength / Uint8Array.BYTES_PER_ELEMENT);
      };
      !function () {
        function e() {
          this.crc32 = new lBe();
        }
        e.prototype.update = function (e) {
          var t;
          ("string" == typeof (t = e) ? 0 !== t.length : 0 !== t.byteLength) && this.crc32.update(function (e) {
            return e instanceof Uint8Array ? e : "string" == typeof e ? aBe(e) : ArrayBuffer.isView(e) ? new Uint8Array(e.buffer, e.byteOffset, e.byteLength / Uint8Array.BYTES_PER_ELEMENT) : new Uint8Array(e);
          }(e));
        }, e.prototype.digest = function () {
          return (0, oBe.sH)(this, void 0, void 0, (function () {
            return (0, oBe.YH)(this, (function (e) {
              return [2, (t = this.crc32.digest(), new Uint8Array([(4278190080 & t) >> 24, (16711680 & t) >> 16, (65280 & t) >> 8, 255 & t]))];
              var t;
            }));
          }));
        }, e.prototype.reset = function () {
          this.crc32 = new lBe();
        };
      }();
      var cBe,
        lBe = function () {
          function e() {
            this.checksum = 4294967295;
          }
          return e.prototype.update = function (e) {
            var t, r;
            try {
              for (var n = (0, oBe.Ju)(e), s = n.next(); !s.done; s = n.next()) {
                var o = s.value;
                this.checksum = this.checksum >>> 8 ^ uBe[255 & (this.checksum ^ o)];
              }
            } catch (e) {
              t = {
                error: e
              };
            } finally {
              try {
                s && !s.done && (r = n.return) && r.call(n);
              } finally {
                if (t) throw t.error;
              }
            }
            return this;
          }, e.prototype.digest = function () {
            return (4294967295 ^ this.checksum) >>> 0;
          }, e;
        }(),
        uBe = function (e) {
          if (!Uint32Array.from) {
            for (var t = new Uint32Array(e.length), r = 0; r < e.length;) t[r] = e[r], r += 1;
            return t;
          }
          return Uint32Array.from(e);
        }([0, 1996959894, 3993919788, 2567524794, 124634137, 1886057615, 3915621685, 2657392035, 249268274, 2044508324, 3772115230, 2547177864, 162941995, 2125561021, 3887607047, 2428444049, 498536548, 1789927666, 4089016648, 2227061214, 450548861, 1843258603, 4107580753, 2211677639, 325883990, 1684777152, 4251122042, 2321926636, 335633487, 1661365465, 4195302755, 2366115317, 997073096, 1281953886, 3579855332, 2724688242, 1006888145, 1258607687, 3524101629, 2768942443, 901097722, 1119000684, 3686517206, 2898065728, 853044451, 1172266101, 3705015759, 2882616665, 651767980, 1373503546, 3369554304, 3218104598, 565507253, 1454621731, 3485111705, 3099436303, 671266974, 1594198024, 3322730930, 2970347812, 795835527, 1483230225, 3244367275, 3060149565, 1994146192, 31158534, 2563907772, 4023717930, 1907459465, 112637215, 2680153253, 3904427059, 2013776290, 251722036, 2517215374, 3775830040, 2137656763, 141376813, 2439277719, 3865271297, 1802195444, 476864866, 2238001368, 4066508878, 1812370925, 453092731, 2181625025, 4111451223, 1706088902, 314042704, 2344532202, 4240017532, 1658658271, 366619977, 2362670323, 4224994405, 1303535960, 984961486, 2747007092, 3569037538, 1256170817, 1037604311, 2765210733, 3554079995, 1131014506, 879679996, 2909243462, 3663771856, 1141124467, 855842277, 2852801631, 3708648649, 1342533948, 654459306, 3188396048, 3373015174, 1466479909, 544179635, 3110523913, 3462522015, 1591671054, 702138776, 2966460450, 3352799412, 1504918807, 783551873, 3082640443, 3233442989, 3988292384, 2596254646, 62317068, 1957810842, 3939845945, 2647816111, 81470997, 1943803523, 3814918930, 2489596804, 225274430, 2053790376, 3826175755, 2466906013, 167816743, 2097651377, 4027552580, 2265490386, 503444072, 1762050814, 4150417245, 2154129355, 426522225, 1852507879, 4275313526, 2312317920, 282753626, 1742555852, 4189708143, 2394877945, 397917763, 1622183637, 3604390888, 2714866558, 953729732, 1340076626, 3518719985, 2797360999, 1068828381, 1219638859, 3624741850, 2936675148, 906185462, 1090812512, 3747672003, 2825379669, 829329135, 1181335161, 3412177804, 3160834842, 628085408, 1382605366, 3423369109, 3138078467, 570562233, 1426400815, 3317316542, 2998733608, 733239954, 1555261956, 3268935591, 3050360625, 752459403, 1541320221, 2607071920, 3965973030, 1969922972, 40735498, 2617837225, 3943577151, 1913087877, 83908371, 2512341634, 3803740692, 2075208622, 213261112, 2463272603, 3855990285, 2094854071, 198958881, 2262029012, 4057260610, 1759359992, 534414190, 2176718541, 4139329115, 1873836001, 414664567, 2282248934, 4279200368, 1711684554, 285281116, 2405801727, 4167216745, 1634467795, 376229701, 2685067896, 3608007406, 1308918612, 956543938, 2808555105, 3495958263, 1231636301, 1047427035, 2932959818, 3654703836, 1088359270, 936918e3, 2847714899, 3736837829, 1202900863, 817233897, 3183342108, 3401237130, 1404277552, 615818150, 3134207493, 3453421203, 1423857449, 601450431, 3009837614, 3294710456, 1567103746, 711928724, 3020668471, 3272380065, 1510334235, 755167117]),
        dBe = r(2909);
      class pBe {
        bytes;
        constructor(e) {
          if (this.bytes = e, 8 !== e.byteLength) throw new Error("Int64 buffers must be exactly 8 bytes");
        }
        static fromNumber(e) {
          if (e > 0x8000000000000000 || e < -0x8000000000000000) throw new Error(`${e} is too large (or, if negative, too small) to represent as an Int64`);
          const t = new Uint8Array(8);
          for (let r = 7, n = Math.abs(Math.round(e)); r > -1 && n > 0; r--, n /= 256) t[r] = n;
          return e < 0 && mBe(t), new pBe(t);
        }
        valueOf() {
          const e = this.bytes.slice(0),
            t = 128 & e[0];
          return t && mBe(e), parseInt((0, dBe.n)(e), 16) * (t ? -1 : 1);
        }
        toString() {
          return String(this.valueOf());
        }
      }
      function mBe(e) {
        for (let t = 0; t < 8; t++) e[t] ^= 255;
        for (let t = 7; t > -1 && (e[t]++, 0 === e[t]); t--);
      }
      class hBe {
        toUtf8;
        fromUtf8;
        constructor(e, t) {
          this.toUtf8 = e, this.fromUtf8 = t;
        }
        format(e) {
          const t = [];
          for (const r of Object.keys(e)) {
            const n = this.fromUtf8(r);
            t.push(Uint8Array.from([n.byteLength]), n, this.formatHeaderValue(e[r]));
          }
          const r = new Uint8Array(t.reduce((e, t) => e + t.byteLength, 0));
          let n = 0;
          for (const e of t) r.set(e, n), n += e.byteLength;
          return r;
        }
        formatHeaderValue(e) {
          switch (e.type) {
            case "boolean":
              return Uint8Array.from([e.value ? 0 : 1]);
            case "byte":
              return Uint8Array.from([2, e.value]);
            case "short":
              const t = new DataView(new ArrayBuffer(3));
              return t.setUint8(0, 3), t.setInt16(1, e.value, !1), new Uint8Array(t.buffer);
            case "integer":
              const r = new DataView(new ArrayBuffer(5));
              return r.setUint8(0, 4), r.setInt32(1, e.value, !1), new Uint8Array(r.buffer);
            case "long":
              const n = new Uint8Array(9);
              return n[0] = 5, n.set(e.value.bytes, 1), n;
            case "binary":
              const s = new DataView(new ArrayBuffer(3 + e.value.byteLength));
              s.setUint8(0, 6), s.setUint16(1, e.value.byteLength, !1);
              const o = new Uint8Array(s.buffer);
              return o.set(e.value, 3), o;
            case "string":
              const i = this.fromUtf8(e.value),
                a = new DataView(new ArrayBuffer(3 + i.byteLength));
              a.setUint8(0, 7), a.setUint16(1, i.byteLength, !1);
              const c = new Uint8Array(a.buffer);
              return c.set(i, 3), c;
            case "timestamp":
              const l = new Uint8Array(9);
              return l[0] = 8, l.set(pBe.fromNumber(e.value.valueOf()).bytes, 1), l;
            case "uuid":
              if (!xBe.test(e.value)) throw new Error(`Invalid UUID received: ${e.value}`);
              const u = new Uint8Array(17);
              return u[0] = 9, u.set((0, dBe.a)(e.value.replace(/\-/g, "")), 1), u;
          }
        }
        parse(e) {
          const t = {};
          let r = 0;
          for (; r < e.byteLength;) {
            const n = e.getUint8(r++),
              s = this.toUtf8(new Uint8Array(e.buffer, e.byteOffset + r, n));
            switch (r += n, e.getUint8(r++)) {
              case 0:
                t[s] = {
                  type: fBe,
                  value: !0
                };
                break;
              case 1:
                t[s] = {
                  type: fBe,
                  value: !1
                };
                break;
              case 2:
                t[s] = {
                  type: gBe,
                  value: e.getInt8(r++)
                };
                break;
              case 3:
                t[s] = {
                  type: yBe,
                  value: e.getInt16(r, !1)
                }, r += 2;
                break;
              case 4:
                t[s] = {
                  type: wBe,
                  value: e.getInt32(r, !1)
                }, r += 4;
                break;
              case 5:
                t[s] = {
                  type: vBe,
                  value: new pBe(new Uint8Array(e.buffer, e.byteOffset + r, 8))
                }, r += 8;
                break;
              case 6:
                const n = e.getUint16(r, !1);
                r += 2, t[s] = {
                  type: _Be,
                  value: new Uint8Array(e.buffer, e.byteOffset + r, n)
                }, r += n;
                break;
              case 7:
                const o = e.getUint16(r, !1);
                r += 2, t[s] = {
                  type: bBe,
                  value: this.toUtf8(new Uint8Array(e.buffer, e.byteOffset + r, o))
                }, r += o;
                break;
              case 8:
                t[s] = {
                  type: SBe,
                  value: new Date(new pBe(new Uint8Array(e.buffer, e.byteOffset + r, 8)).valueOf())
                }, r += 8;
                break;
              case 9:
                const i = new Uint8Array(e.buffer, e.byteOffset + r, 16);
                r += 16, t[s] = {
                  type: kBe,
                  value: `${(0, dBe.n)(i.subarray(0, 4))}-${(0, dBe.n)(i.subarray(4, 6))}-${(0, dBe.n)(i.subarray(6, 8))}-${(0, dBe.n)(i.subarray(8, 10))}-${(0, dBe.n)(i.subarray(10))}`
                };
                break;
              default:
                throw new Error("Unrecognized header type tag");
            }
          }
          return t;
        }
      }
      !function (e) {
        e[e.boolTrue = 0] = "boolTrue", e[e.boolFalse = 1] = "boolFalse", e[e.byte = 2] = "byte", e[e.short = 3] = "short", e[e.integer = 4] = "integer", e[e.long = 5] = "long", e[e.byteArray = 6] = "byteArray", e[e.string = 7] = "string", e[e.timestamp = 8] = "timestamp", e[e.uuid = 9] = "uuid";
      }(cBe || (cBe = {}));
      const fBe = "boolean",
        gBe = "byte",
        yBe = "short",
        wBe = "integer",
        vBe = "long",
        _Be = "binary",
        bBe = "string",
        SBe = "timestamp",
        kBe = "uuid",
        xBe = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;
      class EBe {
        headerMarshaller;
        messageBuffer;
        isEndOfStream;
        constructor(e, t) {
          this.headerMarshaller = new hBe(e, t), this.messageBuffer = [], this.isEndOfStream = !1;
        }
        feed(e) {
          this.messageBuffer.push(this.decode(e));
        }
        endOfStream() {
          this.isEndOfStream = !0;
        }
        getMessage() {
          const e = this.messageBuffer.pop(),
            t = this.isEndOfStream;
          return {
            getMessage: () => e,
            isEndOfStream: () => t
          };
        }
        getAvailableMessages() {
          const e = this.messageBuffer;
          this.messageBuffer = [];
          const t = this.isEndOfStream;
          return {
            getMessages: () => e,
            isEndOfStream: () => t
          };
        }
        encode({
          headers: e,
          body: t
        }) {
          const r = this.headerMarshaller.format(e),
            n = r.byteLength + t.byteLength + 16,
            s = new Uint8Array(n),
            o = new DataView(s.buffer, s.byteOffset, s.byteLength),
            i = new lBe();
          return o.setUint32(0, n, !1), o.setUint32(4, r.byteLength, !1), o.setUint32(8, i.update(s.subarray(0, 8)).digest(), !1), s.set(r, 12), s.set(t, r.byteLength + 12), o.setUint32(n - 4, i.update(s.subarray(8, n - 4)).digest(), !1), s;
        }
        decode(e) {
          const {
            headers: t,
            body: r
          } = function ({
            byteLength: e,
            byteOffset: t,
            buffer: r
          }) {
            if (e < 16) throw new Error("Provided message too short to accommodate event stream message overhead");
            const n = new DataView(r, t, e),
              s = n.getUint32(0, !1);
            if (e !== s) throw new Error("Reported message length does not match received message length");
            const o = n.getUint32(4, !1),
              i = n.getUint32(8, !1),
              a = n.getUint32(e - 4, !1),
              c = new lBe().update(new Uint8Array(r, t, 8));
            if (i !== c.digest()) throw new Error(`The prelude checksum specified in the message (${i}) does not match the calculated CRC32 checksum (${c.digest()})`);
            if (c.update(new Uint8Array(r, t + 8, e - 12)), a !== c.digest()) throw new Error(`The message checksum (${c.digest()}) did not match the expected value of ${a}`);
            return {
              headers: new DataView(r, t + 8 + 4, o),
              body: new Uint8Array(r, t + 8 + 4 + o, s - o - 16)
            };
          }(e);
          return {
            headers: this.headerMarshaller.parse(t),
            body: r
          };
        }
        formatHeaders(e) {
          return this.headerMarshaller.format(e);
        }
      }
      var IBe = r(86507),
        TBe = r(6846);
      const CBe = new TextEncoder(),
        PBe = {
          appstream2: "appstream",
          cloudhsmv2: "cloudhsm",
          email: "ses",
          marketplace: "aws-marketplace",
          mobile: "AWSMobileHubService",
          pinpoint: "mobiletargeting",
          queue: "sqs",
          "git-codecommit": "codecommit",
          "mturk-requester-sandbox": "mturk-requester",
          "personalize-runtime": "personalize"
        },
        ABe = new Set(["authorization", "content-type", "content-length", "user-agent", "presigned-expires", "expect", "x-amzn-trace-id", "range", "connection"]);
      class RBe {
        constructor({
          method: e,
          url: t,
          headers: r,
          body: n,
          accessKeyId: s,
          secretAccessKey: o,
          sessionToken: i,
          service: a,
          region: c,
          cache: l,
          datetime: u,
          signQuery: d,
          appendSessionToken: p,
          allHeaders: m,
          singleEncode: h
        }) {
          if (null == t) throw new TypeError("url is a required option");
          if (null == s) throw new TypeError("accessKeyId is a required option");
          if (null == o) throw new TypeError("secretAccessKey is a required option");
          let f, g;
          this.method = e || (n ? "POST" : "GET"), this.url = new URL(t), this.headers = new Headers(r || {}), this.body = n, this.accessKeyId = s, this.secretAccessKey = o, this.sessionToken = i, a && c || ([f, g] = function (e, t) {
            const {
              hostname: r,
              pathname: n
            } = e;
            if (r.endsWith(".on.aws")) {
              const e = r.match(/^[^.]{1,63}\.lambda-url\.([^.]{1,63})\.on\.aws$/);
              return null != e ? ["lambda", e[1] || ""] : ["", ""];
            }
            if (r.endsWith(".r2.cloudflarestorage.com")) return ["s3", "auto"];
            if (r.endsWith(".backblazeb2.com")) {
              const e = r.match(/^(?:[^.]{1,63}\.)?s3\.([^.]{1,63})\.backblazeb2\.com$/);
              return null != e ? ["s3", e[1] || ""] : ["", ""];
            }
            const s = r.replace("dualstack.", "").match(/([^.]{1,63})\.(?:([^.]{0,63})\.)?amazonaws\.com(?:\.cn)?$/);
            let o = s && s[1] || "",
              i = s && s[2];
            if ("us-gov" === i) i = "us-gov-west-1";else if ("s3" === i || "s3-accelerate" === i) i = "us-east-1", o = "s3";else if ("iot" === o) o = r.startsWith("iot.") ? "execute-api" : r.startsWith("data.jobs.iot.") ? "iot-jobs-data" : "/mqtt" === n ? "iotdevicegateway" : "iotdata";else if ("autoscaling" === o) {
              const e = (t.get("X-Amz-Target") || "").split(".")[0];
              "AnyScaleFrontendService" === e ? o = "application-autoscaling" : "AnyScaleScalingPlannerFrontendService" === e && (o = "autoscaling-plans");
            } else null == i && o.startsWith("s3-") ? (i = o.slice(3).replace(/^fips-|^external-1/, ""), o = "s3") : o.endsWith("-fips") ? o = o.slice(0, -5) : i && /-\d$/.test(o) && !/-\d$/.test(i) && ([o, i] = [i, o]);
            return [PBe[o] || o, i || ""];
          }(this.url, this.headers)), this.service = a || f || "", this.region = c || g || "us-east-1", this.cache = l || new Map(), this.datetime = u || new Date().toISOString().replace(/[:-]|\.\d{3}/g, ""), this.signQuery = d, this.appendSessionToken = p || "iotdevicegateway" === this.service, this.headers.delete("Host"), "s3" !== this.service || this.signQuery || this.headers.has("X-Amz-Content-Sha256") || this.headers.set("X-Amz-Content-Sha256", "UNSIGNED-PAYLOAD");
          const y = this.signQuery ? this.url.searchParams : this.headers;
          if (y.set("X-Amz-Date", this.datetime), this.sessionToken && !this.appendSessionToken && y.set("X-Amz-Security-Token", this.sessionToken), this.signableHeaders = ["host", ...this.headers.keys()].filter(e => m || !ABe.has(e)).sort(), this.signedHeaders = this.signableHeaders.join(";"), this.canonicalHeaders = this.signableHeaders.map(e => e + ":" + ("host" === e ? this.url.host : (this.headers.get(e) || "").replace(/\s+/g, " "))).join("\n"), this.credentialString = [this.datetime.slice(0, 8), this.region, this.service, "aws4_request"].join("/"), this.signQuery && ("s3" !== this.service || y.has("X-Amz-Expires") || y.set("X-Amz-Expires", "86400"), y.set("X-Amz-Algorithm", "AWS4-HMAC-SHA256"), y.set("X-Amz-Credential", this.accessKeyId + "/" + this.credentialString), y.set("X-Amz-SignedHeaders", this.signedHeaders)), "s3" === this.service) try {
            this.encodedPath = decodeURIComponent(this.url.pathname.replace(/\+/g, " "));
          } catch (e) {
            this.encodedPath = this.url.pathname;
          } else this.encodedPath = this.url.pathname.replace(/\/+/g, "/");
          h || (this.encodedPath = encodeURIComponent(this.encodedPath).replace(/%2F/g, "/")), this.encodedPath = DBe(this.encodedPath);
          const w = new Set();
          this.encodedSearch = [...this.url.searchParams].filter(([e]) => {
            if (!e) return !1;
            if ("s3" === this.service) {
              if (w.has(e)) return !1;
              w.add(e);
            }
            return !0;
          }).map(e => e.map(e => DBe(encodeURIComponent(e)))).sort(([e, t], [r, n]) => e < r ? -1 : e > r ? 1 : t < n ? -1 : t > n ? 1 : 0).map(e => e.join("=")).join("&");
        }
        async sign() {
          return this.signQuery ? (this.url.searchParams.set("X-Amz-Signature", await this.signature()), this.sessionToken && this.appendSessionToken && this.url.searchParams.set("X-Amz-Security-Token", this.sessionToken)) : this.headers.set("Authorization", await this.authHeader()), {
            method: this.method,
            url: this.url,
            headers: this.headers,
            body: this.body
          };
        }
        async authHeader() {
          return ["AWS4-HMAC-SHA256 Credential=" + this.accessKeyId + "/" + this.credentialString, "SignedHeaders=" + this.signedHeaders, "Signature=" + (await this.signature())].join(", ");
        }
        async signature() {
          const e = this.datetime.slice(0, 8),
            t = [this.secretAccessKey, e, this.region, this.service].join();
          let r = this.cache.get(t);
          if (!r) {
            const n = await MBe("AWS4" + this.secretAccessKey, e),
              s = await MBe(n, this.region),
              o = await MBe(s, this.service);
            r = await MBe(o, "aws4_request"), this.cache.set(t, r);
          }
          return BBe(await MBe(r, await this.stringToSign()));
        }
        async stringToSign() {
          return ["AWS4-HMAC-SHA256", this.datetime, this.credentialString, BBe(await JBe(await this.canonicalString()))].join("\n");
        }
        async canonicalString() {
          return [this.method.toUpperCase(), this.encodedPath, this.encodedSearch, this.canonicalHeaders + "\n", this.signedHeaders, await this.hexBodyHash()].join("\n");
        }
        async hexBodyHash() {
          let e = this.headers.get("X-Amz-Content-Sha256") || ("s3" === this.service && this.signQuery ? "UNSIGNED-PAYLOAD" : null);
          if (null == e) {
            if (this.body && "string" != typeof this.body && !("byteLength" in this.body)) throw new Error("body must be a string, ArrayBuffer or ArrayBufferView, unless you include the X-Amz-Content-Sha256 header");
            e = BBe(await JBe(this.body || ""));
          }
          return e;
        }
      }
      async function MBe(e, t) {
        const r = await crypto.subtle.importKey("raw", "string" == typeof e ? CBe.encode(e) : e, {
          name: "HMAC",
          hash: {
            name: "SHA-256"
          }
        }, !1, ["sign"]);
        return crypto.subtle.sign("HMAC", r, CBe.encode(t));
      }
      async function JBe(e) {
        return crypto.subtle.digest("SHA-256", "string" == typeof e ? CBe.encode(e) : e);
      }
      const OBe = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "a", "b", "c", "d", "e", "f"];