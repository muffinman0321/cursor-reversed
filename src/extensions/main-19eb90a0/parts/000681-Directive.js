"use strict";

      r.d(t, {
        po: () => c,
        P$: () => u,
        Yz: () => M,
        cZ: () => B,
        Ms: () => g,
        $P: () => W,
        eb: () => V,
        C4: () => R,
        nr: () => q,
        Bl: () => f,
        uT: () => H,
        hr: () => K
      });
      const n = 0,
        s = 1,
        o = 2,
        i = 3,
        a = 4;
      var c;
      !function (e) {
        e.SAFE = "safe", e.CODE = "code", e.CREDENTIALS = "credentials", e.PATH = "path", e.PROVIDER_INFO = "provider_info", e.UNSPECIFIED = "unspecified";
      }(c || (c = {}));
      const l = [c.CODE, c.CREDENTIALS, c.PATH, c.PROVIDER_INFO, c.UNSPECIFIED];
      var u;
      function d(e, t, r) {
        if (r === c.SAFE) return !0;
        if (t === u.UNSAFE_ALWAYS_ALLOWED) return !0;
        if (r === c.CREDENTIALS || r === c.UNSPECIFIED) return !1;
        if (t !== u.STORAGE_FOR_TRAINING && t !== u.STORAGE_FOR_LOGGING && t !== u.STORAGE_FOR_USAGE) {
          throw new Error(`Unknown purpose: ${t}`);
        }
        switch (e) {
          case s:
          case n:
            return !1;
          case o:
            if (t === u.STORAGE_FOR_LOGGING) return r === c.PATH || r === c.PROVIDER_INFO;
            if (t === u.STORAGE_FOR_TRAINING) return !1;
            if (t === u.STORAGE_FOR_USAGE) return !0;
            throw new Error(`Unknown purpose: ${t}`);
          case i:
          case a:
            return !0;
          default:
            throw new Error(`Unknown privacy mode: ${e}`);
        }
      }
      let p;
      function m(e, t) {
        return !1 !== e.enforceRedaction && (!0 === e.enforceRedaction || t === c.CREDENTIALS || t === c.UNSPECIFIED || e.privacyMode !== n && (p?.() ?? !1));
      }
      function h(e) {
        return "object" == typeof e && null !== e && "privacyMode" in e ? e : (t = e, void 0 !== r ? {
          privacyMode: t,
          enforceRedaction: r
        } : {
          privacyMode: t
        });
        var t, r;
      }
      function f(e, t) {
        if (t === c.CREDENTIALS || t === c.UNSPECIFIED) return !0;
        if (t === c.SAFE) return !1;
        if (!l.includes(t)) return !1;
        switch (e) {
          case i:
          case a:
            return !1;
          case s:
          case o:
          case n:
            return !0;
          default:
            return !0;
        }
      }
      function g(e) {
        return `[redacted:${e}]`;
      }
      function y(e) {
        const {
          privacyMode: t,
          classification: r,
          fieldName: n,
          unredactedValue: s
        } = e;
        return m({
          privacyMode: t,
          enforceRedaction: e.enforceRedaction
        }, r) && f(t, r) ? g(n) : s;
      }
      var w;
      !function (e) {
        e.STORAGE_FOR_TRAINING = "storage_for_training", e.STORAGE_FOR_LOGGING = "storage_for_logging", e.STORAGE_FOR_USAGE = "storage_for_usage", e.UNSAFE_ALWAYS_ALLOWED = "unsafe_always_allowed";
      }(u || (u = {}));
      const v = "undefined" != typeof process && !1;
      const _ = "[PRIVACY REDACTION] unwrapping UNSPECIFIED field — classify this field",
        b = "[PRIVACY REDACTION] unwrapping with PrivacyMode.UNSPECIFIED — resolve privacy mode",
        S = "[PRIVACY REDACTION] logger not initialized — call setRedactionLogger() at process startup",
        k = "[PRIVACY REDACTION] would have been redacted but enforceRedaction is false",
        I = "[PRIVACY REDACTION] error logging violation",
        x = "[PRIVACY REDACTION] implicit serialization of would-be-redacted field",
        E = "[PRIVACY REDACTION] ERROR: Redaction via implicit serialization caught in test, please call unwrap() explicitly";
      function C(e) {
        if (e.classification === c.UNSPECIFIED) try {
          P?.info({
            redaction_field_name: e.fieldName,
            redaction_classification: e.classification
          }, _);
        } catch (e) {
          console.error(I, e);
        }
        if (e.privacyMode === n) try {
          P?.info({
            redaction_field_name: e.fieldName,
            redaction_classification: e.classification,
            redaction_privacy_mode: e.privacyMode
          }, b);
        } catch (e) {
          console.error(I, e);
        }
      }
      function T(e) {
        if (void 0 === P) console.error(S);else try {
          P.info({
            redaction_field_name: e.fieldName,
            redaction_classification: e.classification,
            redaction_privacy_mode: e.privacyMode,
            redaction_enforcement_skipped: !0
          }, k);
        } catch (e) {
          console.error(I, e);
        }
      }
      let P;
      class A {
        #Ae;
        #Je;
        __classification;
        __fieldName;
        __isRedacted;
        __privacyMode;
        constructor(e, t, r, n) {
          const s = h(n);
          this.#Ae = e, this.#Je = s, this.__classification = t, this.__fieldName = r, this.__privacyMode = s.privacyMode, this.__isRedacted = f(s.privacyMode, t);
        }
        #Re() {
          return y({
            privacyMode: this.#Je.privacyMode,
            classification: this.__classification,
            fieldName: this.__fieldName,
            unredactedValue: this.#Ae,
            enforceRedaction: this.#Je.enforceRedaction
          });
        }
        #Be(e) {
          return new w(e, this.__classification, this.__fieldName, this.#Je);
        }
        #Me(e) {
          if (this.__isRedacted && !m(this.#Je, this.__classification)) {
            if (v) throw new Error(`${E} (field=${this.__fieldName}, classification=${this.__classification}, path=${e})`);
            try {
              P?.info({
                redaction_field_name: this.__fieldName,
                redaction_classification: this.__classification,
                redaction_privacy_mode: this.__privacyMode,
                redaction_serialization_path: e
              }, x);
            } catch {}
          }
        }
        get length() {
          return this.#Ae.length;
        }
        get empty() {
          return 0 === this.#Ae.length;
        }
        getPrivacyContext() {
          return void 0 !== this.#Je.enforceRedaction ? {
            privacyMode: this.#Je.privacyMode,
            enforceRedaction: this.#Je.enforceRedaction
          } : {
            privacyMode: this.#Je.privacyMode
          };
        }
        unwrap(e, t) {
          const r = {
            fieldName: this.__fieldName,
            classification: this.__classification,
            privacyMode: this.__privacyMode
          };
          if (C(r), d(this.__privacyMode, e, this.__classification)) return this.#Ae;
          const n = t?.enforcing || m(this.#Je, this.__classification);
          if (n || v || T(r), !n) return this.#Ae;
          if (t?.redactUnallowedFieldsInsteadOfThrowing) return g(this.__fieldName);
          throw new Error(`Unwrap not allowed for purpose ${e} with classification ${this.__classification} and privacy mode ${this.__privacyMode}`);
        }
        __clone(e) {
          return new w(e, this.__classification, `${this.__fieldName}.clone`, this.#Je);
        }
        safeTransform(e) {
          return this.#Be(e(this.#Ae));
        }
        toString() {
          return this.#Me("toString"), this.#Re();
        }
        toJSON() {
          return this.#Me("toJSON"), this.#Re();
        }
        valueOf() {
          return this.#Me("valueOf"), this.#Re();
        }
        [Symbol.toPrimitive](e) {
          return "string" === e || "default" === e ? (this.#Me("toPrimitive"), this.#Re()) : NaN;
        }
        get [Symbol.toStringTag]() {
          return "RedactedString";
        }
        startsWith(e, t) {
          return this.#Ae.startsWith(e, t);
        }
        endsWith(e, t) {
          return this.#Ae.endsWith(e, t);
        }
        includes(e, t) {
          return this.#Ae.includes(e, t);
        }
        trim() {
          return this.#Be(this.#Ae.trim());
        }
        trimStart() {
          return this.#Be(this.#Ae.trimStart());
        }
        trimLeft() {
          return this.#Be(this.#Ae.trimStart());
        }
        trimEnd() {
          return this.#Be(this.#Ae.trimEnd());
        }
        trimRight() {
          return this.#Be(this.#Ae.trimEnd());
        }
        slice(e, t) {
          return this.#Be(this.#Ae.slice(e, t));
        }
        substring(e, t) {
          return this.#Be(this.#Ae.substring(e, t));
        }
        substr(e, t) {
          return this.#Be(this.#Ae.substr(e, t));
        }
        toLowerCase() {
          return this.#Be(this.#Ae.toLowerCase());
        }
        toUpperCase() {
          return this.#Be(this.#Ae.toUpperCase());
        }
        toLocaleLowerCase(e) {
          return this.#Be(this.#Ae.toLocaleLowerCase(e));
        }
        toLocaleUpperCase(e) {
          return this.#Be(this.#Ae.toLocaleUpperCase(e));
        }
        replace(e, t) {
          return this.#Be(this.#Ae.replace(e, t));
        }
        replaceAll(e, t) {
          return this.#Be(this.#Ae.replaceAll(e, t));
        }
        padStart(e, t) {
          return this.#Be(this.#Ae.padStart(e, t));
        }
        padEnd(e, t) {
          return this.#Be(this.#Ae.padEnd(e, t));
        }
        repeat(e) {
          return this.#Be(this.#Ae.repeat(e));
        }
        normalize(e) {
          return this.#Be(this.#Ae.normalize(e));
        }
        concat(...e) {
          return this.#Be(this.#Ae.concat(...e));
        }
        charAt(e) {
          return this.#Be(this.#Ae.charAt(e));
        }
        at(e) {
          const t = function (e, t) {
            const r = t < 0 ? e.length + t : t;
            if (!(r < 0 || r >= e.length)) return e[r];
          }(this.#Ae, e);
          return void 0 !== t ? this.#Be(t) : void 0;
        }
        split(e, t) {
          return this.#Ae.split(e, t).map(e => this.#Be(e));
        }
        indexOf(e, t) {
          return this.#Ae.indexOf(e, t);
        }
        lastIndexOf(e, t) {
          return this.#Ae.lastIndexOf(e, t);
        }
        search(e) {
          return this.#Ae.search(e);
        }
        localeCompare(e, t, r) {
          return this.#Ae.localeCompare(e, t, r);
        }
      }
      w = A;
      class J {
        #Ae;
        #Je;
        __classification;
        __fieldName;
        __isRedacted;
        __privacyMode;
        constructor(e, t, r, n) {
          const s = h(n);
          this.#Ae = e, this.#Je = s, this.__classification = t, this.__fieldName = r, this.__privacyMode = s.privacyMode, this.__isRedacted = f(s.privacyMode, t);
        }
        getPrivacyContext() {
          return void 0 !== this.#Je.enforceRedaction ? {
            privacyMode: this.#Je.privacyMode,
            enforceRedaction: this.#Je.enforceRedaction
          } : {
            privacyMode: this.#Je.privacyMode
          };
        }
        unwrap(e, t) {
          const r = {
            fieldName: this.__fieldName,
            classification: this.__classification,
            privacyMode: this.__privacyMode
          };
          if (C(r), d(this.__privacyMode, e, this.__classification)) return this.#Ae;
          const n = t?.enforcing || m(this.#Je, this.__classification);
          if (n || v || T(r), !n) return this.#Ae;
          if (t?.redactUnallowedFieldsInsteadOfThrowing) return new Uint8Array(0);
          throw new Error(`Unwrap not allowed for purpose ${e} with classification ${this.__classification} and privacy mode ${this.__privacyMode}`);
        }
        __clone(e) {
          return new J(e, this.__classification, this.__fieldName, this.#Je);
        }
        get empty() {
          return 0 === this.#Ae.length;
        }
        get length() {
          return this.#Ae.length;
        }
        safeTransform(e) {
          return new J(e(this.#Ae), this.__classification, this.__fieldName, this.#Je);
        }
      }
      function R(e) {
        return e instanceof A;
      }
      function B(e, t, r, n) {
        return new A(e, t, r, n);
      }
      function M(e, t, r, n) {
        return new J(e, t, r, n);
      }
      function q(e) {
        return B(e, c.SAFE, "safe", a);
      }
      c.CREDENTIALS, c.UNSPECIFIED, c.CODE, c.PATH, c.PROVIDER_INFO, c.SAFE;
      class O {
        text;
        providerOptions;
        type = "text";
        constructor(e, t) {
          this.text = e, this.providerOptions = t;
        }
        toString() {
          return String(this.text);
        }
      }
      class D {
        image;
        mimeType;
        providerOptions;
        type = "image";
        __privacyContext;
        constructor(e, t, r, s) {
          this.image = e, this.mimeType = t, this.providerOptions = r, this.__privacyContext = s ? h(s) : {
            privacyMode: n
          };
        }
        toString() {
          const e = "string" == typeof this.image ? this.image : this.image.toString();
          return y({
            privacyMode: this.__privacyContext.privacyMode,
            classification: c.CODE,
            fieldName: "image",
            unredactedValue: e,
            enforceRedaction: this.__privacyContext.enforceRedaction
          });
        }
        toJSON() {
          return this.toString();
        }
      }
      class N {
        data;
        mimeType;
        providerOptions;
        type = "file";
        __privacyContext;
        constructor(e, t, r, s) {
          this.data = e, this.mimeType = t, this.providerOptions = r, this.__privacyContext = s ? h(s) : {
            privacyMode: n
          };
        }
        toString() {
          const e = "string" == typeof this.data ? this.data : this.data.toString();
          return y({
            privacyMode: this.__privacyContext.privacyMode,
            classification: c.CODE,
            fieldName: "file",
            unredactedValue: e,
            enforceRedaction: this.__privacyContext.enforceRedaction
          });
        }
        toJSON() {
          return this.toString();
        }
      }
      class U {
        type = "tool-call";
        toolCallId;
        toolName;
        args;
        providerOptions;
        constructor(e) {
          this.toolCallId = e.toolCallId, this.toolName = e.toolName, this.args = e.args, this.providerOptions = e.providerOptions;
        }
        toString() {
          return String(this.args);
        }
      }
      class F {
        originalType;
        data;
        type = "unknown";
        constructor(e, t) {
          this.originalType = e, this.data = t;
        }
        toString() {
          return String(this.data);
        }
      }
      class $ {
        type = "tool-result";
        toolCallId;
        toolName;
        result;
        resultIsJson;
        isError;
        providerOptions;
        experimental_content;
        constructor(e) {
          this.toolCallId = e.toolCallId, this.toolName = e.toolName, this.result = e.result, this.resultIsJson = e.resultIsJson, this.isError = e.isError, this.providerOptions = e.providerOptions, this.experimental_content = e.experimental_content;
        }
        toString() {
          return String(this.result);
        }
      }
      const L = {
        messageIdentity: !0,
        contentIdentity: !0
      };
      let j = {
        ...L
      };
      const G = new Map();
      function z(e, t, r, n) {
        if (!e) return n();
        const s = t.get(r);
        if (void 0 !== s) return s;
        const o = n();
        return t.set(r, o), o;
      }
      function H(e, t) {
        const r = h(t),
          n = function (e) {
            const t = function (e) {
                return `${e.privacyMode}:${e.enforceRedaction ?? "gate"}`;
              }(e),
              r = G.get(t);
            if (void 0 !== r) return r;
            const n = {
              message: new WeakMap(),
              userContent: new WeakMap(),
              assistantContent: new WeakMap(),
              toolContent: new WeakMap()
            };
            return G.set(t, n), n;
          }(r);
        if (j.messageIdentity) {
          const t = n.message.get(e);
          if (void 0 !== t) return t;
        }
        const s = e.role;
        let o;
        switch (s) {
          case "user":
            o = function (e, t, r) {
              if ("string" == typeof e.content) return {
                _privacyMode: t.privacyMode,
                role: "user",
                content: B(e.content, c.CODE, "user_content", t),
                providerOptions: e.providerOptions
              };
              const n = e.content,
                s = z(j.contentIdentity, r.userContent, n, () => n.map(e => function (e, t) {
                  const r = e.type;
                  switch (r) {
                    case "text":
                      return new O(B(e.text, c.CODE, "user_text", t), e.providerOptions);
                    case "image":
                      return new D(e.image, e.mimeType, e.providerOptions, t);
                    case "file":
                      return new N(e.data, e.mimeType, e.providerOptions, t);
                    default:
                      throw new Error(`Unhandled user content part type: ${r}`);
                  }
                }(e, t)));
              return {
                _privacyMode: t.privacyMode,
                role: "user",
                content: s,
                providerOptions: e.providerOptions
              };
            }(e, r, n);
            break;
          case "assistant":
            o = function (e, t, r) {
              const n = e;
              if ("string" == typeof e.content) return {
                _privacyMode: t.privacyMode,
                role: "assistant",
                content: B(e.content, c.CODE, "assistant_content", t),
                ...(void 0 !== n.id && {
                  id: n.id
                }),
                ...(void 0 !== e.providerOptions && {
                  providerOptions: e.providerOptions
                })
              };
              const s = e.content,
                o = z(j.contentIdentity, r.assistantContent, s, () => s.map(e => function (e, t) {
                  const r = e,
                    n = r.type;
                  switch (n) {
                    case "text":
                      {
                        const r = e;
                        return new O(B(r.text, c.CODE, "assistant_text", t), r.providerOptions);
                      }
                    case "tool-call":
                      {
                        const r = e;
                        return new U({
                          toolCallId: r.toolCallId,
                          toolName: r.toolName,
                          args: B(JSON.stringify(r.args), c.CODE, "tool_call_args", t),
                          providerOptions: r.providerOptions
                        });
                      }
                    default:
                      return new F(n, B(JSON.stringify(r), c.CODE, `assistant_${n}`, t));
                  }
                }(e, t)));
              return {
                _privacyMode: t.privacyMode,
                role: "assistant",
                content: o,
                ...(void 0 !== n.id && {
                  id: n.id
                }),
                ...(void 0 !== e.providerOptions && {
                  providerOptions: e.providerOptions
                })
              };
            }(e, r, n);
            break;
          case "tool":
            o = function (e, t, r) {
              const n = e.content,
                s = z(j.contentIdentity, r.toolContent, n, () => n.map(e => function (e, t) {
                  const r = "string" == typeof e.result ? e.result : JSON.stringify(e.result),
                    n = e.experimental_content,
                    s = n?.map(e => "text" === e.type && "string" == typeof e.text ? {
                      type: "text",
                      text: B(e.text, c.CODE, "experimental_content_text", t)
                    } : e);
                  return new $({
                    toolCallId: e.toolCallId,
                    toolName: e.toolName,
                    result: B(r, c.CODE, "tool_result", t),
                    resultIsJson: "string" != typeof e.result,
                    isError: e.isError,
                    providerOptions: e.providerOptions,
                    experimental_content: s
                  });
                }(e, t))),
                o = e;
              return {
                _privacyMode: t.privacyMode,
                role: "tool",
                content: s,
                ...(void 0 !== o.id && {
                  id: o.id
                }),
                ...(void 0 !== e.providerOptions && {
                  providerOptions: e.providerOptions
                })
              };
            }(e, r, n);
            break;
          case "system":
            o = function (e, t) {
              return {
                _privacyMode: t.privacyMode,
                role: "system",
                content: B(e.content, c.CODE, "system_content", t),
                providerOptions: e.providerOptions
              };
            }(e, r);
            break;
          default:
            throw new Error(`Unhandled CoreMessage role: ${s}`);
        }
        return j.messageIdentity && n.message.set(e, o), o;
      }
      function W(e, t, r) {
        const n = e.role;
        switch (n) {
          case "user":
            return function (e, t, r) {
              if (R(e.content)) return {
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
              if (R(e.content)) return {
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
                const o = e.experimental_content?.map(e => "text" === e.type && R(e.text) ? {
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
      function K(e, t) {
        return e.map(e => H(e, t));
      }
      function V(e, t, r) {
        return e.map(e => W(e, t, r));
      }
      Error;