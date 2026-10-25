class yr {
        #e;
        #t;
        __classification;
        __fieldName;
        __isRedacted;
        __privacyMode;
        constructor(e, t, r, n) {
          const o = tr(n);
          this.#e = e, this.#t = o, this.__classification = t, this.__fieldName = r, this.__privacyMode = o.privacyMode, this.__isRedacted = rr(o.privacyMode, t);
        }
        #r() {
          return or({
            privacyMode: this.#t.privacyMode,
            classification: this.__classification,
            fieldName: this.__fieldName,
            unredactedValue: this.#e,
            enforceRedaction: this.#t.enforceRedaction
          });
        }
        #n(e) {
          return new sr(e, this.__classification, this.__fieldName, this.#t);
        }
        #o(e) {
          if (this.__isRedacted && !er(this.#t, this.__classification)) {
            if (ir) throw new Error(`${hr} (field=${this.__fieldName}, classification=${this.__classification}, path=${e})`);
            try {
              gr?.info({
                redaction_field_name: this.__fieldName,
                redaction_classification: this.__classification,
                redaction_privacy_mode: this.__privacyMode,
                redaction_serialization_path: e
              }, pr);
            } catch {}
          }
        }
        get length() {
          return this.#e.length;
        }
        get empty() {
          return 0 === this.#e.length;
        }
        getPrivacyContext() {
          return void 0 !== this.#t.enforceRedaction ? {
            privacyMode: this.#t.privacyMode,
            enforceRedaction: this.#t.enforceRedaction
          } : {
            privacyMode: this.#t.privacyMode
          };
        }
        unwrap(e, t) {
          const r = {
            fieldName: this.__fieldName,
            classification: this.__classification,
            privacyMode: this.__privacyMode
          };
          if (mr(r), Xt(this.__privacyMode, e, this.__classification)) return this.#e;
          const n = t?.enforcing || er(this.#t, this.__classification);
          if (n || ir || fr(r), !n) return this.#e;
          if (t?.redactUnallowedFieldsInsteadOfThrowing) return nr(this.__fieldName);
          throw new Error(`Unwrap not allowed for purpose ${e} with classification ${this.__classification} and privacy mode ${this.__privacyMode}`);
        }
        __clone(e) {
          return new sr(e, this.__classification, `${this.__fieldName}.clone`, this.#t);
        }
        safeTransform(e) {
          return this.#n(e(this.#e));
        }
        toString() {
          return this.#o("toString"), this.#r();
        }
        toJSON() {
          return this.#o("toJSON"), this.#r();
        }
        valueOf() {
          return this.#o("valueOf"), this.#r();
        }
        [Symbol.toPrimitive](e) {
          return "string" === e || "default" === e ? (this.#o("toPrimitive"), this.#r()) : NaN;
        }
        get [Symbol.toStringTag]() {
          return "RedactedString";
        }
        startsWith(e, t) {
          return this.#e.startsWith(e, t);
        }
        endsWith(e, t) {
          return this.#e.endsWith(e, t);
        }
        includes(e, t) {
          return this.#e.includes(e, t);
        }
        trim() {
          return this.#n(this.#e.trim());
        }
        trimStart() {
          return this.#n(this.#e.trimStart());
        }
        trimLeft() {
          return this.#n(this.#e.trimStart());
        }
        trimEnd() {
          return this.#n(this.#e.trimEnd());
        }
        trimRight() {
          return this.#n(this.#e.trimEnd());
        }
        slice(e, t) {
          return this.#n(this.#e.slice(e, t));
        }
        substring(e, t) {
          return this.#n(this.#e.substring(e, t));
        }
        substr(e, t) {
          return this.#n(this.#e.substr(e, t));
        }
        toLowerCase() {
          return this.#n(this.#e.toLowerCase());
        }
        toUpperCase() {
          return this.#n(this.#e.toUpperCase());
        }
        toLocaleLowerCase(e) {
          return this.#n(this.#e.toLocaleLowerCase(e));
        }
        toLocaleUpperCase(e) {
          return this.#n(this.#e.toLocaleUpperCase(e));
        }
        replace(e, t) {
          return this.#n(this.#e.replace(e, t));
        }
        replaceAll(e, t) {
          return this.#n(this.#e.replaceAll(e, t));
        }
        padStart(e, t) {
          return this.#n(this.#e.padStart(e, t));
        }
        padEnd(e, t) {
          return this.#n(this.#e.padEnd(e, t));
        }
        repeat(e) {
          return this.#n(this.#e.repeat(e));
        }
        normalize(e) {
          return this.#n(this.#e.normalize(e));
        }
        concat(...e) {
          return this.#n(this.#e.concat(...e));
        }
        charAt(e) {
          return this.#n(this.#e.charAt(e));
        }
        at(e) {
          const t = function (e, t) {
            const r = t < 0 ? e.length + t : t;
            if (!(r < 0 || r >= e.length)) return e[r];
          }(this.#e, e);
          return void 0 !== t ? this.#n(t) : void 0;
        }
        split(e, t) {
          return this.#e.split(e, t).map(e => this.#n(e));
        }
        indexOf(e, t) {
          return this.#e.indexOf(e, t);
        }
        lastIndexOf(e, t) {
          return this.#e.lastIndexOf(e, t);
        }
        search(e) {
          return this.#e.search(e);
        }
        localeCompare(e, t, r) {
          return this.#e.localeCompare(e, t, r);
        }
      }
      sr = yr;
      class vr {
        #e;
        #t;
        __classification;
        __fieldName;
        __isRedacted;
        __privacyMode;
        constructor(e, t, r, n) {
          const o = tr(n);
          this.#e = e, this.#t = o, this.__classification = t, this.__fieldName = r, this.__privacyMode = o.privacyMode, this.__isRedacted = rr(o.privacyMode, t);
        }
        getPrivacyContext() {
          return void 0 !== this.#t.enforceRedaction ? {
            privacyMode: this.#t.privacyMode,
            enforceRedaction: this.#t.enforceRedaction
          } : {
            privacyMode: this.#t.privacyMode
          };
        }
        unwrap(e, t) {
          const r = {
            fieldName: this.__fieldName,
            classification: this.__classification,
            privacyMode: this.__privacyMode
          };
          if (mr(r), Xt(this.__privacyMode, e, this.__classification)) return this.#e;
          const n = t?.enforcing || er(this.#t, this.__classification);
          if (n || ir || fr(r), !n) return this.#e;
          if (t?.redactUnallowedFieldsInsteadOfThrowing) return new Uint8Array(0);
          throw new Error(`Unwrap not allowed for purpose ${e} with classification ${this.__classification} and privacy mode ${this.__privacyMode}`);
        }
        __clone(e) {
          return new vr(e, this.__classification, this.__fieldName, this.#t);
        }
        get empty() {
          return 0 === this.#e.length;
        }
        get length() {
          return this.#e.length;
        }
        safeTransform(e) {
          return new vr(e(this.#e), this.__classification, this.__fieldName, this.#t);
        }
      }
      function wr(e) {
        return e instanceof yr;
      }
      function br(e, t, r, n) {
        return new yr(e, t, r, n);
      }
      function _r(e, t, r, n) {
        return new vr(e, t, r, n);
      }
      function Sr(e) {
        return br(e, Vt.SAFE, "safe", Yt);
      }
      Vt.CREDENTIALS, Vt.UNSPECIFIED, Vt.CODE, Vt.PATH, Vt.PROVIDER_INFO, Vt.SAFE;
      class xr {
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
      class kr {
        image;
        mimeType;
        providerOptions;
        type = "image";
        __privacyContext;
        constructor(e, t, r, n) {
          this.image = e, this.mimeType = t, this.providerOptions = r, this.__privacyContext = n ? tr(n) : {
            privacyMode: zt
          };
        }
        toString() {
          const e = "string" == typeof this.image ? this.image : this.image.toString();
          return or({
            privacyMode: this.__privacyContext.privacyMode,
            classification: Vt.CODE,
            fieldName: "image",
            unredactedValue: e,
            enforceRedaction: this.__privacyContext.enforceRedaction
          });
        }
        toJSON() {
          return this.toString();
        }
      }
      class Tr {
        data;
        mimeType;
        providerOptions;
        type = "file";
        __privacyContext;
        constructor(e, t, r, n) {
          this.data = e, this.mimeType = t, this.providerOptions = r, this.__privacyContext = n ? tr(n) : {
            privacyMode: zt
          };
        }
        toString() {
          const e = "string" == typeof this.data ? this.data : this.data.toString();
          return or({
            privacyMode: this.__privacyContext.privacyMode,
            classification: Vt.CODE,
            fieldName: "file",
            unredactedValue: e,
            enforceRedaction: this.__privacyContext.enforceRedaction
          });
        }
        toJSON() {
          return this.toString();
        }
      }
      class Er {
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
      class Cr {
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
      class Ir {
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
      const Ar = {
        messageIdentity: !0,
        contentIdentity: !0
      };
      let Pr = {
        ...Ar
      };
      const Mr = new Map();
      function Rr(e, t, r, n) {
        if (!e) return n();
        const o = t.get(r);
        if (void 0 !== o) return o;
        const s = n();
        return t.set(r, s), s;
      }
      function Or(e, t) {
        const r = tr(t),
          n = function (e) {
            const t = function (e) {
                return `${e.privacyMode}:${e.enforceRedaction ?? "gate"}`;
              }(e),
              r = Mr.get(t);
            if (void 0 !== r) return r;
            const n = {
              message: new WeakMap(),
              userContent: new WeakMap(),
              assistantContent: new WeakMap(),
              toolContent: new WeakMap()
            };
            return Mr.set(t, n), n;
          }(r);
        if (Pr.messageIdentity) {
          const t = n.message.get(e);
          if (void 0 !== t) return t;
        }
        const o = e.role;
        let s;
        switch (o) {
          case "user":
            s = function (e, t, r) {
              if ("string" == typeof e.content) return {
                _privacyMode: t.privacyMode,
                role: "user",
                content: br(e.content, Vt.CODE, "user_content", t),
                providerOptions: e.providerOptions
              };
              const n = e.content,
                o = Rr(Pr.contentIdentity, r.userContent, n, () => n.map(e => function (e, t) {
                  const r = e.type;
                  switch (r) {
                    case "text":
                      return new xr(br(e.text, Vt.CODE, "user_text", t), e.providerOptions);
                    case "image":
                      return new kr(e.image, e.mimeType, e.providerOptions, t);
                    case "file":
                      return new Tr(e.data, e.mimeType, e.providerOptions, t);
                    default:
                      throw new Error(`Unhandled user content part type: ${r}`);
                  }
                }(e, t)));
              return {
                _privacyMode: t.privacyMode,
                role: "user",
                content: o,
                providerOptions: e.providerOptions
              };
            }(e, r, n);
            break;
          case "assistant":
            s = function (e, t, r) {
              const n = e;
              if ("string" == typeof e.content) return {
                _privacyMode: t.privacyMode,
                role: "assistant",
                content: br(e.content, Vt.CODE, "assistant_content", t),
                ...(void 0 !== n.id && {
                  id: n.id
                }),
                ...(void 0 !== e.providerOptions && {
                  providerOptions: e.providerOptions
                })
              };
              const o = e.content,
                s = Rr(Pr.contentIdentity, r.assistantContent, o, () => o.map(e => function (e, t) {
                  const r = e,
                    n = r.type;
                  switch (n) {
                    case "text":
                      {
                        const r = e;
                        return new xr(br(r.text, Vt.CODE, "assistant_text", t), r.providerOptions);
                      }
                    case "tool-call":
                      {
                        const r = e;
                        return new Er({
                          toolCallId: r.toolCallId,
                          toolName: r.toolName,
                          args: br(JSON.stringify(r.args), Vt.CODE, "tool_call_args", t),
                          providerOptions: r.providerOptions
                        });
                      }
                    default:
                      return new Cr(n, br(JSON.stringify(r), Vt.CODE, `assistant_${n}`, t));
                  }
                }(e, t)));
              return {
                _privacyMode: t.privacyMode,
                role: "assistant",
                content: s,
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
            s = function (e, t, r) {
              const n = e.content,
                o = Rr(Pr.contentIdentity, r.toolContent, n, () => n.map(e => function (e, t) {
                  const r = "string" == typeof e.result ? e.result : JSON.stringify(e.result),
                    n = e.experimental_content,
                    o = n?.map(e => "text" === e.type && "string" == typeof e.text ? {
                      type: "text",
                      text: br(e.text, Vt.CODE, "experimental_content_text", t)
                    } : e);
                  return new Ir({
                    toolCallId: e.toolCallId,
                    toolName: e.toolName,
                    result: br(r, Vt.CODE, "tool_result", t),
                    resultIsJson: "string" != typeof e.result,
                    isError: e.isError,
                    providerOptions: e.providerOptions,
                    experimental_content: o
                  });
                }(e, t))),
                s = e;
              return {
                _privacyMode: t.privacyMode,
                role: "tool",
                content: o,
                ...(void 0 !== s.id && {
                  id: s.id
                }),
                ...(void 0 !== e.providerOptions && {
                  providerOptions: e.providerOptions
                })
              };
            }(e, r, n);
            break;
          case "system":
            s = function (e, t) {
              return {
                _privacyMode: t.privacyMode,
                role: "system",
                content: br(e.content, Vt.CODE, "system_content", t),
                providerOptions: e.providerOptions
              };
            }(e, r);
            break;
          default:
            throw new Error(`Unhandled CoreMessage role: ${o}`);
        }
        return Pr.messageIdentity && n.message.set(e, s), s;
      }
      function Dr(e, t, r) {
        const n = e.role;
        switch (n) {
          case "user":
            return function (e, t, r) {
              if (wr(e.content)) return {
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
              if (wr(e.content)) return {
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
                      let o;
                      try {
                        o = JSON.parse(n);
                      } catch {
                        o = n;
                      }
                      return {
                        type: "tool-call",
                        toolCallId: e.toolCallId,
                        toolName: e.toolName,
                        args: o,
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
                let o = n;
                if (e.resultIsJson) try {
                  o = JSON.parse(n);
                } catch {}
                const s = e.experimental_content?.map(e => "text" === e.type && wr(e.text) ? {
                  type: "text",
                  text: e.text.unwrap(t, r)
                } : e);
                return {
                  type: "tool-result",
                  toolCallId: e.toolCallId,
                  toolName: e.toolName,
                  result: o,
                  ...(void 0 !== e.isError && {
                    isError: e.isError
                  }),
                  ...(void 0 !== e.providerOptions && {
                    providerOptions: e.providerOptions
                  }),
                  ...(void 0 !== s && {
                    experimental_content: s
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
      function Nr(e, t) {
        return e.map(e => Or(e, t));
      }
      function Fr(e, t, r) {
        return e.map(e => Dr(e, t, r));
      }
      Error;