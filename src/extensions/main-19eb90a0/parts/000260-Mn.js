class Mn {
        constructor(e, t, r, n, s, o, i, a, c, l) {
          this.promptSession = e, this.stateHandler = t, this.interactionListener = r, this.tools = n, this.extraT = s, this.modelId = o, this.deliveryTail = l, this.retryOptions = i ?? {}, this.enableTranscriptEnrichment = a ?? !1, this.summarizationPrompt = b(c);
        }
        getModelId() {
          return this.modelId;
        }
        getMetricsModelLabel() {
          return this.modelId;
        }
        partitionMessages(e, t) {
          if (e.length < 3) throw new Error(`Self-summary requires at least 3 messages, got ${e.length}`);
          const {
            systemMessage: r,
            userInfoMessage: n,
            messagesForSummarization: s
          } = (0, c.YO)(e);
          if (!r || "system" !== r.role) throw new Error("Expected system message in conversation");
          const o = e[He(e)],
            i = (0, c.L_)(s);
          return {
            systemMessage: r,
            userInfoMessage: n,
            messagesToSummarize: s,
            preservedTailMessages: o ? [o] : [],
            trailingMessages: Bn(e, t, this.deliveryTail),
            skillBlocks: i
          };
        }
        async generateSummary(e, t, r) {
          if (!t.systemMessage) throw new Error("Expected system message in conversation");
          const n = t.preservedTailMessages[0] ?? t.userInfoMessage ?? t.systemMessage,
            s = [t.systemMessage, ...(t.userInfoMessage ? [t.userInfoMessage] : []), ...t.messagesToSummarize, {
              _privacyMode: n._privacyMode,
              role: "user",
              content: (0, g.nr)(this.summarizationPrompt),
              providerOptions: c.UR
            }],
            {
              assistantMessage: o
            } = await Rn(e, this.promptSession, this.stateHandler, this.interactionListener, s.map(e => (0, g.$P)(e, g.P$.UNSAFE_ALWAYS_ALLOWED)), this.tools, this.extraT, {
              preservedPrefixMessageCount: 1 + (void 0 !== t.userInfoMessage ? 1 : 0),
              ...this.retryOptions
            });
          return {
            text: je((0, g.uT)(o, this.stateHandler.getPrivacyMode())).unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED)
          };
        }
        buildSummaryMessage(e, t, r) {
          const n = this.stateHandler.selfSummaryCount + 1,
            s = (0, c.k8)("self-summary", r, {
              includeTranscript: this.enableTranscriptEnrichment
            }),
            o = `${(0, c.OO)("self-summary", s)}\n\nYour conversation was summarized due to context constraints. Here is the summary of the conversation so far:\n\n<summary_content>\n${e.text}\n</summary_content>${(0, c.mh)("self-summary", s)}\n\nTotal summaries generated so far for this user query: ${n}\n\nIf the task is complete, respond to the user. Otherwise, continue working on the task.`,
            i = (t.preservedTailMessages[0] ?? t.userInfoMessage ?? t.systemMessage)._privacyMode ?? this.stateHandler.getPrivacyMode();
          return {
            message: (0, g.uT)({
              role: "user",
              content: o,
              providerOptions: {
                cursor: {
                  isSummary: !0
                }
              }
            }, i),
            summaryTextLength: o.length
          };
        }
        assembleFinalMessages(e, t) {
          if (!e.systemMessage) throw new Error("Expected system message in conversation");
          return [e.systemMessage, ...(e.userInfoMessage ? [e.userInfoMessage] : []), ...e.preservedTailMessages, t];
        }
        async summarize(e, t, r) {
          const n = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const s = fn(n, (0, d.VI)(e.withName("SelfSummarizer.summarize")), !1).ctx,
              o = performance.now();
            yn.info(s, "[self-summary] SelfSummarizer.summarize starting", {
              summarization: {
                messageCount: t.length,
                modelId: this.modelId
              }
            });
            try {
              const e = await (0, c.Di)(this, s, t, r),
                n = (0, g.cZ)(e.rawSummary.text, g.po.CODE, "summary", this.stateHandler.getPrivacyMode());
              return yn.info(s, "[self-summary] SelfSummarizer.summarize completed", {
                summarization: {
                  summaryTextLength: e.rawSummary.text.length,
                  fullReplacementMessagesCount: e.fullReplacementMessages.length,
                  messagesActuallySummarizedCount: e.messagesActuallySummarized.length
                }
              }), {
                ...e,
                summary: {
                  summary: n
                },
                onPersisted: () => {
                  this.stateHandler.incrementSelfSummaryCount();
                }
              };
            } finally {
              Sn.histogram(s, performance.now() - o, (0, O.b9)(s));
            }
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            gn(n);
          }
        }
      }
      var qn = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, s;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (s = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            s && (n = function () {
              try {
                s.call(this);
              } catch (e) {
                return Promise.reject(e);
              }
            }), e.stack.push({
              value: t,
              dispose: n,
              async: r
            });
          } else r && e.stack.push({
            async: !0
          });
          return t;
        },
        On = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              s = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === s) return s = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var o = n.dispose.call(n.value);
                  if (n.async) return s |= 2, Promise.resolve(o).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else s |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === s) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      const Dn = (0, u.h)("@anysphere/agent"),
        Nn = {
          mode: "explicit"
        },
        Un = (0, p.v5)("anthropic_compaction.input_token", {
          description: "Input tokens consumed during Anthropic compaction",
          labelNames: ["mode"]
        }),
        Fn = (0, p.v5)("anthropic_compaction.output_token", {
          description: "Output tokens generated during Anthropic compaction",
          labelNames: ["mode"]
        }),
        $n = (0, p.v5)("anthropic_compaction.cache_read_token", {
          description: "Cache read tokens during Anthropic compaction",
          labelNames: ["mode"]
        }),
        Ln = (0, p.v5)("anthropic_compaction.cache_write_token", {
          description: "Cache write tokens during Anthropic compaction",
          labelNames: ["mode"]
        }),
        jn = (0, p.v5)("anthropic_compaction.time_taken_ms", {
          description: "Time taken for Anthropic compaction in milliseconds",
          labelNames: ["mode"]
        }),
        Gn = (0, p.Pu)("anthropic_compaction.status", {
          description: "Count of Anthropic compaction attempts and their outcomes",
          labelNames: ["outcome", "errorKind", "mode"]
        });
      class zn {
        constructor(e, t, r, n, s, o, i = {}) {
          this.promptSession = e, this.stateHandler = t, this.interactionListener = r, this.tools = n, this.extraT = s, this.modelId = o;
          const {
            deliveryTail: a,
            promptVariant: c,
            ...l
          } = i;
          this.retryOptions = l, this.deliveryTail = a, this.compactionPrompt = S(c);
        }
        getModelId() {
          return this.modelId;
        }
        getMetricsModelLabel() {
          return this.modelId;
        }
        partitionMessages(e, t) {
          const {
              systemMessage: r,
              userInfoMessage: n,
              messagesForSummarization: s
            } = (0, c.YO)(e),
            o = (0, c.L_)(s);
          return {
            systemMessage: r,
            userInfoMessage: n,
            messagesToSummarize: s,
            preservedTailMessages: [],
            trailingMessages: Bn(e, t, this.deliveryTail),
            skillBlocks: o
          };
        }
        async generateSummary(e, t, r) {
          if (!t.systemMessage) throw new Error("Expected system message in conversation");
          const n = t.preservedTailMessages[0] ?? t.userInfoMessage ?? t.systemMessage;
          Dn.info(e, "[anthropic-compaction] generating summary via explicit user prompt");
          const s = [t.systemMessage, ...(t.userInfoMessage ? [t.userInfoMessage] : []), ...t.messagesToSummarize, {
              _privacyMode: n._privacyMode,
              role: "user",
              content: (0, g.nr)(this.compactionPrompt),
              providerOptions: c.UR
            }],
            {
              assistantMessage: o,
              inputTokens: i,
              outputTokens: a,
              cacheReadTokens: l,
              cacheWriteTokens: u
            } = await Rn(e, this.promptSession, this.stateHandler, this.interactionListener, s.map(e => (0, g.$P)(e, g.P$.UNSAFE_ALWAYS_ALLOWED)), this.tools, this.extraT, {
              preservedPrefixMessageCount: 1 + (void 0 !== t.userInfoMessage ? 1 : 0),
              ...this.retryOptions
            });
          Un.histogram(e, i, Nn), Fn.histogram(e, a, Nn), $n.histogram(e, l, Nn), Ln.histogram(e, u, Nn);
          const d = je((0, g.uT)(o, this.stateHandler.getPrivacyMode())).unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED);
          let p = d.trim();
          if (p.startsWith("<analysis>")) {
            const e = p.indexOf("</analysis>");
            -1 !== e && (p = p.slice(e + 11));
          }
          if (p.trimEnd().endsWith("</analysis>")) {
            const e = p.lastIndexOf("<analysis>");
            -1 !== e && -1 !== p.lastIndexOf("</summary>", e) && (p = p.slice(0, e));
          }
          const m = p.indexOf("<summary>"),
            h = p.lastIndexOf("</summary>");
          return {
            text: -1 !== m && h > m ? p.slice(m + 9, h).trim() : p.trim() || d,
            inputTokens: i,
            outputTokens: a
          };
        }
        buildSummaryMessage(e, t, r) {
          const n = (0, c.k8)("anthropic-compaction", r),
            s = `${(0, c.OO)("anthropic-compaction", n)}\n\n<summary>\n${e.text}\n</summary>${(0, c.mh)("anthropic-compaction", n)}`,
            o = (t.preservedTailMessages[0] ?? t.userInfoMessage ?? t.systemMessage)._privacyMode ?? this.stateHandler.getPrivacyMode();
          return {
            message: (0, g.uT)({
              role: "user",
              content: s,
              providerOptions: {
                cursor: {
                  isSummary: !0
                }
              }
            }, o),
            summaryTextLength: s.length
          };
        }
        assembleFinalMessages(e, t) {
          if (!e.systemMessage) throw new Error("Expected system message in conversation");
          return [e.systemMessage, ...(e.userInfoMessage ? [e.userInfoMessage] : []), t];
        }
        async summarize(e, t, r) {
          const n = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const s = qn(n, (0, d.VI)(e.withName("AnthropicCompactionHandler.summarize")), !1).ctx,
              o = performance.now();
            Dn.info(s, "[anthropic-compaction] summarize starting", {
              messageCount: t.length,
              modelId: this.modelId
            });
            try {
              const e = await (0, c.Di)(this, s, t, r),
                n = (0, g.cZ)(e.rawSummary.text, g.po.CODE, "compaction-summary", this.stateHandler.getPrivacyMode());
              return Dn.info(s, "[anthropic-compaction] summarize completed", {
                summaryTextLength: e.rawSummary.text.length,
                fullReplacementMessagesCount: e.fullReplacementMessages.length,
                messagesActuallySummarizedCount: e.messagesActuallySummarized.length
              }), Gn.increment(s, 1, {
                outcome: "success",
                errorKind: "Ok",
                ...Nn
              }), {
                ...e,
                summary: {
                  summary: n
                },
                onPersisted: () => {
                  this.stateHandler.incrementSelfSummaryCount();
                }
              };
            } catch (e) {
              const t = (0, c.iM)(e, {
                transientRetryDelayMs: 0
              }).errorType;
              throw Gn.increment(s, 1, {
                outcome: "failed",
                errorKind: t,
                ...Nn
              }), e;
            } finally {
              jn.histogram(s, performance.now() - o, Nn);
            }
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            On(n);
          }
        }
      }
      function Hn(e, t, ...r) {
        const n = t || {},
          s = (n.children ? Array.isArray(n.children) ? n.children : [n.children] : r).filter(e => null != e && "boolean" != typeof e && "" !== e);
        return {
          type: e,
          props: {
            ...n,
            children: s.length > 0 ? s : void 0
          },
          children: s.length > 0 ? s : void 0
        };
      }
      function Wn(e) {
        return Hn("Fragment", e);
      }
      function Kn(e, t) {
        return Hn(e, t);
      }
      const Vn = "system_notification",
        Yn = `</${Vn}>`;
      function Zn(e) {
        return !0 === e.isRootProjectConversation;
      }
      const Qn = {
        System: e => Hn("System", e),
        User: e => Hn("User", e),
        Assistant: e => Hn("Assistant", e),
        Tool: e => Hn("Tool", e),
        Conversation: e => Hn(Wn, e),
        Fragment: Wn
      };
      class Xn {
        constructor(e) {
          this.metadata = {}, this.components = {
            ...Qn,
            ...e.components
          };
        }
        renderToMessages(e) {
          if (null == e || "boolean" == typeof e) return [];
          if ("string" == typeof e || "number" == typeof e) return [{
            role: "user",
            content: String(e)
          }];
          if (Array.isArray(e)) return e.flatMap(e => this.renderToMessages(e));
          const t = e;
          return this.renderElement(t);
        }
        renderElement(e) {
          if ("function" == typeof e.type) {
            const t = e.type(e.props);
            return this.renderToMessages(t);
          }
          if ("string" == typeof e.type) return this.renderIntrinsicElement(e.type, e.props);
          throw new Error(`Unknown element type: ${e.type}`);
        }
        renderIntrinsicElement(e, t) {
          switch (e) {
            case "System":
              return [{
                role: "system",
                content: this.renderContent(t.children),
                ...(t.name && {
                  name: t.name
                })
              }];
            case "User":
              return [{
                role: "user",
                content: this.renderContent(t.children),
                ...(t.name && {
                  name: t.name
                })
              }];
            case "Assistant":
              return [{
                role: "assistant",
                content: this.renderContent(t.children),
                ...(t.name && {
                  name: t.name
                })
              }];
            case "Tool":
              return [{
                role: "tool",
                content: this.renderContent(t.children),
                toolCallId: t.tool_call_id,
                ...(t.name && {
                  name: t.name
                })
              }];
            case "Fragment":
              return this.renderToMessages(t.children);
            case "p":
            case "section":
            case "ul":
            case "ol":
            case "li":
            case "h1":
            case "h2":
            case "h3":
            case "h4":
            case "h5":
            case "h6":
            case "x":
            case "pre":
            case "br":
              return [];
            default:
              if (this.components[e]) {
                const r = this.components[e](t);
                return this.renderToMessages(r);
              }
              throw new Error(`Unknown component type: ${e}`);
          }
        }
        renderContent(e) {
          return null == e || "boolean" == typeof e ? "" : "string" == typeof e || "number" == typeof e ? String(e) : Array.isArray(e) ? this.renderParagraphAwareContent(e) : this.renderContentNode(e);
        }
        renderContentNode(e) {
          if (null == e || "boolean" == typeof e) return "";
          if ("string" == typeof e || "number" == typeof e) return String(e);
          if (Array.isArray(e)) {
            const t = [];
            for (const r of e) Array.isArray(r) ? t.push(...r) : t.push(r);
            return this.renderParagraphAwareContent(t);
          }
          const t = e;
          if ("function" == typeof t.type) {
            const e = t.type(t.props);
            return this.renderContent(e);
          }
          if ("p" === t.type) {
            return this.renderContent(t.props.children);
          }
          if ("Fragment" === t.type) return this.renderContent(t.props.children);
          if ("h1" === t.type || "h2" === t.type || "h3" === t.type || "h4" === t.type || "h5" === t.type || "h6" === t.type) {
            const e = this.renderContent(t.props.children);
            return this.formatHeading(t.type, e);
          }
          if ("x" === t.type) return this.renderXElement(t.props);
          if ("section" === t.type) return this.renderSection(t.props);
          if ("br" === t.type) return "\n";
          if ("pre" === t.type) return this.renderPreContent(t.props.children);
          if ("ul" === t.type) return this.renderUnorderedList(t.props.children);
          if ("ol" === t.type) return this.renderOrderedList(t.props.children);
          if ("li" === t.type) {
            return `- ${this.renderContent(t.props.children)}`;
          }
          return this.renderToMessages(t).map(e => e.content).join("\n");
        }
        renderParagraphAwareContent(e) {
          const t = this.flattenNodes(e),
            r = [];
          let n = [];
          const s = () => {
            if (n.length > 0) {
              const e = n.join("");
              e.trim() ? r.push({
                content: this.normalizeWhitespace(e),
                isSection: !1
              }) : e.includes("\n") && r.push({
                content: e,
                isSection: !1
              }), n = [];
            }
          };
          for (const e of t) if (e && "object" == typeof e && !Array.isArray(e) && "type" in e) {
            const t = e;
            if ("function" == typeof t.type) {
              const e = t.type(t.props);
              if (this.isBlockElement(e)) {
                s();
                const t = this.renderContentNode(e);
                if (t.trim()) {
                  const n = this.isSectionElement(e);
                  r.push({
                    content: t.trim(),
                    isSection: n
                  });
                }
              } else {
                const t = this.flattenNodes(Array.isArray(e) ? e : [e]);
                for (const e of t) {
                  const t = this.renderContentNode(e);
                  t && n.push(t);
                }
              }
            } else if ("p" === t.type || "section" === t.type || "ul" === t.type || "ol" === t.type || "h1" === t.type || "h2" === t.type || "h3" === t.type || "h4" === t.type || "h5" === t.type || "h6" === t.type || "x" === t.type || "pre" === t.type) {
              s();
              const e = this.renderContentNode(t),
                n = "pre" === t.type,
                o = n ? e : e.trim();
              if (o || n) {
                const e = "section" === t.type;
                r.push({
                  content: o,
                  isSection: e
                });
              }
            } else {
              const t = this.renderContentNode(e);
              null != t && n.push(t);
            }
          } else {
            const t = this.renderContentNode(e);
            t && n.push(t);
          }
          if (s(), 0 === r.length) return "";
          let o = r[0].content;
          for (let e = 1; e < r.length; e++) {
            const t = r[e - 1],
              n = r[e],
              s = !n.content.trim(),
              i = t.content.trim() && t.content.endsWith("\n");
            o += s || i ? n.content : `\n\n${n.content}`;
          }
          return o.replace(/^\n+/, "").replace(/\n+$/, "");
        }
        flattenNodes(e) {
          const t = [];
          for (const r of e) if (null != r && "boolean" != typeof r) if (Array.isArray(r)) t.push(...this.flattenNodes(r));else if ("object" == typeof r && "type" in r) {
            const e = r;
            if ("Fragment" === e.type) {
              const r = e.props.children;
              if (null != r) {
                const e = Array.isArray(r) ? r : [r];
                t.push(...this.flattenNodes(e));
              }
            } else if ("function" == typeof e.type) {
              const r = e.type(e.props);
              if (null != r) {
                const e = Array.isArray(r) ? r : [r];
                t.push(...this.flattenNodes(e));
              }
            } else t.push(r);
          } else t.push(r);
          return t;
        }
        formatHeading(e, t) {
          if (!t.trim()) return "";
          const r = parseInt(e.slice(1), 10);
          return `${"#".repeat(r)} ${t.trim()}`;
        }
        renderXElement(e) {
          const {
              children: t,
              key: r,
              tag: n,
              ...s
            } = e,
            o = n || "x",
            i = this.renderContent(t),
            a = Object.keys(s).filter(e => null != s[e]).map(e => {
              const t = s[e];
              return "boolean" == typeof t ? t ? e : "" : `${e}="${String(t).replace(/"/g, "&quot;")}"`;
            }).filter(e => e).join(" "),
            c = a ? ` ${a}` : "";
          return i.trim() ? `<${o}${c}>${i}</${o}>` : `<${o}${c} />`;
        }
        renderSection(e) {
          const {
              children: t,
              key: r,
              title: n,
              ...s
            } = e,
            o = String(n).toLowerCase().replace(/\s+/g, "-"),
            i = this.renderContent(t),
            a = Object.keys(s).filter(e => null != s[e]).map(e => {
              const t = s[e];
              return "boolean" == typeof t ? t ? e : "" : `${e}="${String(t).replace(/"/g, "&quot;")}"`;
            }).filter(e => e).join(" "),
            c = a ? ` ${a}` : "";
          return i.trim() ? `<${o}${c}>\n${i}\n</${o}>` : `<${o}${c} />`;
        }
        renderOrderedList(e, t = 0, r = 0) {
          if (null == e) return "";
          const n = [];
          let s = 1;
          const o = " ".repeat(r),
            i = this.flattenListChildren(Array.isArray(e) ? e : [e]);
          for (const e of i) if (e && "object" == typeof e && !Array.isArray(e) && "type" in e) {
            const i = e;
            if ("li" === i.type) {
              const {
                textContent: e,
                nestedLists: a
              } = this.extractListItemContent(i.props.children, t + 1, r + 3);
              if (e.trim() || a.length > 0) {
                if (e.trim()) n.push(`${o}${s}. ${e.trim()}`), n.push(...a);else if (a.length > 0) {
                  const e = a.join("\n"),
                    t = e.indexOf("\n"),
                    i = r + 3;
                  if (-1 === t) n.push(`${o}${s}. ${e.trimStart()}`);else {
                    const r = e.substring(0, t),
                      a = e.substring(t + 1);
                    n.push(`${o}${s}. ${r.trimStart()}`);
                    const c = a.split("\n").map(e => {
                      const t = e.trimStart();
                      return " ".repeat(i) + t;
                    }).join("\n");
                    n.push(c);
                  }
                }
                s++;
              }
            } else {
              const t = this.renderContentNode(e);
              t.trim() && n.push(o + t.trim());
            }
          } else {
            const t = this.renderContentNode(e);
            t.trim() && n.push(o + t.trim());
          }
          return n.join("\n");
        }
        renderUnorderedList(e, t = 0, r = 0) {
          if (null == e) return "";
          const n = [],
            s = " ".repeat(r),
            o = this.flattenListChildren(Array.isArray(e) ? e : [e]);
          for (const e of o) if (e && "object" == typeof e && !Array.isArray(e) && "type" in e) {
            const o = e;
            if ("li" === o.type) {
              const {
                textContent: e,
                nestedLists: i
              } = this.extractListItemContent(o.props.children, t + 1, r + 2);
              (e.trim() || i.length > 0) && (e.trim() && n.push(`${s}- ${e.trim()}`), n.push(...i));
            } else {
              const t = this.renderContentNode(e);
              t.trim() && n.push(s + t.trim());
            }
          } else {
            const t = this.renderContentNode(e);
            t.trim() && n.push(s + t.trim());
          }
          return n.join("\n");
        }
        flattenListChildren(e) {
          const t = [];
          for (const r of e) Array.isArray(r) ? t.push(...this.flattenListChildren(r)) : t.push(r);
          return t;
        }
        extractListItemContent(e, t, r = 0) {
          if (null == e) return {
            textContent: "",
            nestedLists: []
          };
          const n = [],
            s = [],
            o = Array.isArray(e) ? e : [e],
            i = this.flattenListChildren(o);
          for (const e of i) if (e && "object" == typeof e && !Array.isArray(e) && "type" in e) {
            let o = e;
            if ("function" == typeof o.type) {
              const e = o.type(o.props);
              if (!e || "object" != typeof e || Array.isArray(e) || !("type" in e)) {
                const t = this.renderContent(e);
                t && n.push(t);
                continue;
              }
              o = e;
            }
            if ("ul" === o.type) {
              const e = this.renderUnorderedList(o.props.children, t, r);
              e.trim() && s.push(e);
            } else if ("ol" === o.type) {
              const e = this.renderOrderedList(o.props.children, t, r);
              e.trim() && s.push(e);
            } else {
              const e = this.renderContentNode(o);
              e && n.push(e);
            }
          } else {
            const t = this.renderContentNode(e);
            t && n.push(t);
          }
          return {
            textContent: n.join(""),
            nestedLists: s
          };
        }
        renderPreContent(e) {
          if (null == e || "boolean" == typeof e) return "";
          if ("string" == typeof e || "number" == typeof e) return String(e);
          if (Array.isArray(e)) return e.map(e => this.renderPreContent(e)).join("");
          const t = e;
          if ("function" == typeof t.type) {
            const e = t.type(t.props);
            return this.renderPreContent(e);
          }
          return "Fragment" === t.type ? this.renderPreContent(t.props.children) : "br" === t.type ? "\n" : this.renderPreContent(t.props.children);
        }
        isBlockElement(e) {
          if (e && "object" == typeof e && !Array.isArray(e) && "type" in e) {
            const t = e.type;
            return "p" === t || "section" === t || "ul" === t || "ol" === t || "h1" === t || "h2" === t || "h3" === t || "h4" === t || "h5" === t || "h6" === t || "x" === t || "pre" === t;
          }
          return !1;
        }
        isSectionElement(e) {
          return null !== e && "object" == typeof e && !Array.isArray(e) && "type" in e && "section" === e.type;
        }
        normalizeWhitespace(e) {
          const t = e.match(/\n+$/),
            r = t ? t[0] : "";
          return e.replace(/ +/g, " ").trim() + r;
        }
      }
      function es(e, t) {
        return new Xn(t || {}).renderContent(e);
      }
      var ts = r(69584),
        rs = r(89582),
        ns = r(11491),
        ss = r(80017),
        os = (r(69745), r(73136)),
        is = r(76222);
      const as = "cursor-cloud",
        cs = "request-app-secrets",
        ls = "._-/()@+~,=&#'!";
      [...ls].join(" "), new RegExp(`[^\\p{L}\\p{N}\\p{M} ${ls.replace(/[\\\]^-]/g, "\\$&")}]`, "u");
      function us(e) {
        if ("user" !== e.role) return;
        const t = e.content;
        return "string" == typeof t ? t : Array.isArray(t) ? t.filter(e => null !== e && "object" == typeof e && "type" in e && "text" === e.type && "text" in e && "string" == typeof e.text).map(e => e.text).join("") : void 0;
      }
      const ds = ["system_notification", "agent_notification", "task_notification", "side_chat_boundary"],
        ps = /<(?:(\/)\s*([A-Za-z_][\w:.-]*)\s*>|([A-Za-z_][\w:.-]*)(?:\s[^<>]*?)?(\/)?>)/g;
      function ms(e) {
        const t = us(e);
        if (void 0 === t || 0 === t.length) return !1;
        const r = [];
        for (const e of t.matchAll(ps)) {
          const [, t, n, s, o] = e;
          if (void 0 === t || void 0 === n) {
            if (void 0 !== s) {
              if (0 === r.length && ds.includes(s)) return !0;
              void 0 === o && r.push(s);
            }
          } else r[r.length - 1] === n && r.pop();
        }
        return !1;
      }
      const hs = "agent_message",
        fs = new Set(["goal", hs]),
        gs = /\ssource="([^"]*)"/;
      function ys(e) {
        const t = us(e);
        if (void 0 === t || 0 === t.length) return;
        let r, n;
        const s = [];
        for (const e of t.matchAll(ps)) {
          const [o, i, a, c, l] = e,
            u = e.index ?? 0;
          if (void 0 !== i && void 0 !== a) {
            s[s.length - 1] === a && (s.pop(), 0 === s.length && void 0 !== n && (r = t.slice(n, u + o.length), n = void 0));
            continue;
          }
          if (void 0 === c) continue;
          const d = 0 === s.length && c === Vn && fs.has(gs.exec(o)?.[1] ?? "");
          void 0 === l ? (d && (n = u), s.push(c)) : r = d ? o : r;
        }
        return void 0 !== n ? t.slice(n) : r;
      }
      function ws(e) {
        const t = function (e) {
          const t = e.providerOptions;
          return t?.cursor;
        }(e);
        return !0 === t?.isSummary || ms(e);
      }
      const vs = (e, t) => {
        if (e.length !== t.length) return !1;
        for (let r = 0; r < e.length; r++) if (e[r] !== t[r]) return !1;
        return !0;
      };
      function _s(e) {
        return e.filter(e => gt.rFE.has(e.providerIdentifier)).map(e => e.name);
      }
      function bs(e) {
        if (!e?.length) return;
        const t = e.find(e => e.includes("-browser_"));
        if (!t) return;
        const r = t.indexOf("-browser_");
        return r > 0 ? t.substring(0, r) : void 0;
      }
      var Ss = r(76760),
        ks = r(19950),
        Is = r(90066);
      function xs(e) {
        return e.featureFlags?.geminiVideoAttachmentInlineMaxBytes ?? 15728640;
      }
      function Es(e) {
        return e.featureFlags?.geminiVideoAttachmentSignedUrlMaxBytes ?? 15728640;
      }
      function Cs(e) {
        return e === Ye.Y.NO_TRAINING || e === Ye.Y.USAGE_DATA_TRAINING_ALLOWED || e === Ye.Y.USAGE_CODEBASE_TRAINING_ALLOWED;
      }
      function Ts(e) {
        return !!e && e.toLowerCase().includes("gemini");
      }
      async function Ps(e) {
        const t = e.data,
          r = await fetch(e.putUrl, {
            method: "PUT",
            body: t,
            headers: {
              "Content-Type": e.mimeType
            },
            signal: e.signal
          });
        if (!r.ok) throw new Error(`Failed to upload attached media: ${r.status} ${r.statusText}`);
      }
      const As = "\n\n[commit diff truncated due to size; run `git show <sha>` locally for the full output]";
      function Js(e) {
        if (0 === e.length) return {
          type: "text",
          text: ""
        };
        const t = e.map(e => function (e) {
          const t = e.sha ?? "unknown",
            r = e.message ?? "",
            n = e.description,
            s = e.diff ?? "",
            o = `Commit: ${t}\nMessage: ${r}\n`.length + (n ? `Description:\n${n}\n`.length : 0) + 7,
            i = Math.max(0, 32e3 - o),
            a = s.length > i ? s.slice(0, i - 87) + As : s,
            c = [`Commit: ${t}`, `Message: ${r}`];
          n?.trim() && c.push(`Description:\n${n}`);
          a && c.push(`\nDiff:\n${a}`);
          return c.join("\n");
        }(e)).join("\n\n");
        return {
          type: "text",
          text: ["<git_commits>", `The following git commit${e.length > 1 ? "s have" : " has"} been manually attached:`, "", t, "</git_commits>"].join("\n")
        };
      }
      const Rs = "\n\n[diff truncated due to size; run `git diff` locally for the full output]",
        Bs = "\n\n[diff truncated due to size]",
        Ms = "[diff omitted due to size constraints]";
      function qs(e, t, r) {
        const n = new Set(t),
          s = e.filter(e => !n.has(e));
        if (0 === s.length) return "";
        const o = "\n\nThe following files were also edited, but their diff has been excluded for brevity:\n\n",
          i = e => `- ${e}\n`.length,
          a = e => `\n- ${e} more filenames (paths not included for brevity)`.length;
        if (void 0 === r) {
          return o + s.map(e => `- ${e}`).join("\n");
        }
        let c = 87;
        const l = [];
        for (const e of s) {
          const t = i(e),
            n = s.length - l.length - 1;
          if (!(c + t + (n > 0 ? a(n) : 0) <= r)) break;
          l.push(e), c += t;
        }
        const u = s.length - l.length;
        if (0 === l.length) return u > 0 ? `${o}- ${u} files (paths not included for brevity)` : "";
        let d = o + l.map(e => `- ${e}`).join("\n");
        return u > 0 && (d += `\n- ${u} more filenames (paths not included for brevity)`), d;
      }
      function Os(e, t, r = Bs) {
        if (t < 38) return "";
        if (t < r.length) return Ms;
        const n = t - r.length;
        return n <= 0 ? Ms : e.slice(0, n) + r;
      }