class QW {
        constructor(e, t, r, n, s, o, i, a, c, l) {
          this.promptSession = e, this.stateHandler = t, this.interactionListener = r, this.tools = n, this.extraT = s, this.modelId = o, this.deliveryTail = l, this.retryOptions = i ?? {}, this.enableTranscriptEnrichment = a ?? !1, this.summarizationPrompt = Uu(c);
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
          } = ql(e);
          if (!r || "system" !== r.role) throw new Error("Expected system message in conversation");
          const o = e[em(e)],
            i = Ul(s);
          return {
            systemMessage: r,
            userInfoMessage: n,
            messagesToSummarize: s,
            preservedTailMessages: o ? [o] : [],
            trailingMessages: YW(e, t, this.deliveryTail),
            skillBlocks: i
          };
        }
        async generateSummary(e, t, r) {
          if (!t.systemMessage) throw new Error("Expected system message in conversation");
          const n = t.preservedTailMessages[0] ?? t.userInfoMessage ?? t.systemMessage,
            s = [t.systemMessage, ...(t.userInfoMessage ? [t.userInfoMessage] : []), ...t.messagesToSummarize, {
              _privacyMode: n._privacyMode,
              role: "user",
              content: kt(this.summarizationPrompt),
              providerOptions: Vl
            }],
            {
              assistantMessage: o
            } = await VW(e, this.promptSession, this.stateHandler, this.interactionListener, s.map(e => Bt(e, Xe.UNSAFE_ALWAYS_ALLOWED)), this.tools, this.extraT, {
              preservedPrefixMessageCount: 1 + (void 0 !== t.userInfoMessage ? 1 : 0),
              ...this.retryOptions
            });
          return {
            text: Qp(Ot(o, this.stateHandler.getPrivacyMode())).unwrap(Xe.UNSAFE_ALWAYS_ALLOWED)
          };
        }
        buildSummaryMessage(e, t, r) {
          const n = this.stateHandler.selfSummaryCount + 1,
            s = sl("self-summary", r, {
              includeTranscript: this.enableTranscriptEnrichment
            }),
            o = `${al("self-summary", s)}\n\nYour conversation was summarized due to context constraints. Here is the summary of the conversation so far:\n\n<summary_content>\n${e.text}\n</summary_content>${il("self-summary", s)}\n\nTotal summaries generated so far for this user query: ${n}\n\nIf the task is complete, respond to the user. Otherwise, continue working on the task.`;
          return {
            message: Ot({
              role: "user",
              content: o,
              providerOptions: {
                cursor: {
                  isSummary: !0
                }
              }
            }, (t.preservedTailMessages[0] ?? t.userInfoMessage ?? t.systemMessage)._privacyMode ?? this.stateHandler.getPrivacyMode()),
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
            const s = MW(n, (0, Ju.VI)(e.withName("SelfSummarizer.summarize")), !1).ctx,
              o = performance.now();
            OW.info(s, "[self-summary] SelfSummarizer.summarize starting", {
              summarization: {
                messageCount: t.length,
                modelId: this.modelId
              }
            });
            try {
              const e = await Cl(this, s, t, r),
                n = bt(e.rawSummary.text, Ye.CODE, "summary", this.stateHandler.getPrivacyMode());
              return OW.info(s, "[self-summary] SelfSummarizer.summarize completed", {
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
              FW.histogram(s, performance.now() - o, qd(s));
            }
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            JW(n);
          }
        }
      }
      var XW = function (e, t, r) {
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
        ZW = function (e) {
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
      const eH = (0, pe.h)("@anysphere/agent"),
        tH = {
          mode: "explicit"
        },
        rH = (0, te.v5)("anthropic_compaction.input_token", {
          description: "Input tokens consumed during Anthropic compaction",
          labelNames: ["mode"]
        }),
        nH = (0, te.v5)("anthropic_compaction.output_token", {
          description: "Output tokens generated during Anthropic compaction",
          labelNames: ["mode"]
        }),
        sH = (0, te.v5)("anthropic_compaction.cache_read_token", {
          description: "Cache read tokens during Anthropic compaction",
          labelNames: ["mode"]
        }),
        oH = (0, te.v5)("anthropic_compaction.cache_write_token", {
          description: "Cache write tokens during Anthropic compaction",
          labelNames: ["mode"]
        }),
        iH = (0, te.v5)("anthropic_compaction.time_taken_ms", {
          description: "Time taken for Anthropic compaction in milliseconds",
          labelNames: ["mode"]
        }),
        aH = (0, te.Pu)("anthropic_compaction.status", {
          description: "Count of Anthropic compaction attempts and their outcomes",
          labelNames: ["outcome", "errorKind", "mode"]
        });
      class cH {
        constructor(e, t, r, n, s, o, i = {}) {
          this.promptSession = e, this.stateHandler = t, this.interactionListener = r, this.tools = n, this.extraT = s, this.modelId = o;
          const {
            deliveryTail: a,
            promptVariant: c,
            ...l
          } = i;
          this.retryOptions = l, this.deliveryTail = a, this.compactionPrompt = Lu(c);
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
            } = ql(e),
            o = Ul(s);
          return {
            systemMessage: r,
            userInfoMessage: n,
            messagesToSummarize: s,
            preservedTailMessages: [],
            trailingMessages: YW(e, t, this.deliveryTail),
            skillBlocks: o
          };
        }
        async generateSummary(e, t, r) {
          if (!t.systemMessage) throw new Error("Expected system message in conversation");
          const n = t.preservedTailMessages[0] ?? t.userInfoMessage ?? t.systemMessage;
          eH.info(e, "[anthropic-compaction] generating summary via explicit user prompt");
          const s = [t.systemMessage, ...(t.userInfoMessage ? [t.userInfoMessage] : []), ...t.messagesToSummarize, {
              _privacyMode: n._privacyMode,
              role: "user",
              content: kt(this.compactionPrompt),
              providerOptions: Vl
            }],
            {
              assistantMessage: o,
              inputTokens: i,
              outputTokens: a,
              cacheReadTokens: c,
              cacheWriteTokens: l
            } = await VW(e, this.promptSession, this.stateHandler, this.interactionListener, s.map(e => Bt(e, Xe.UNSAFE_ALWAYS_ALLOWED)), this.tools, this.extraT, {
              preservedPrefixMessageCount: 1 + (void 0 !== t.userInfoMessage ? 1 : 0),
              ...this.retryOptions
            });
          rH.histogram(e, i, tH), nH.histogram(e, a, tH), sH.histogram(e, c, tH), oH.histogram(e, l, tH);
          const u = Qp(Ot(o, this.stateHandler.getPrivacyMode())).unwrap(Xe.UNSAFE_ALWAYS_ALLOWED);
          let d = u.trim();
          if (d.startsWith("<analysis>")) {
            const e = d.indexOf("</analysis>");
            -1 !== e && (d = d.slice(e + 11));
          }
          if (d.trimEnd().endsWith("</analysis>")) {
            const e = d.lastIndexOf("<analysis>");
            -1 !== e && -1 !== d.lastIndexOf("</summary>", e) && (d = d.slice(0, e));
          }
          const p = d.indexOf("<summary>"),
            m = d.lastIndexOf("</summary>");
          return {
            text: -1 !== p && m > p ? d.slice(p + 9, m).trim() : d.trim() || u,
            inputTokens: i,
            outputTokens: a
          };
        }
        buildSummaryMessage(e, t, r) {
          const n = sl("anthropic-compaction", r),
            s = `${al("anthropic-compaction", n)}\n\n<summary>\n${e.text}\n</summary>${il("anthropic-compaction", n)}`;
          return {
            message: Ot({
              role: "user",
              content: s,
              providerOptions: {
                cursor: {
                  isSummary: !0
                }
              }
            }, (t.preservedTailMessages[0] ?? t.userInfoMessage ?? t.systemMessage)._privacyMode ?? this.stateHandler.getPrivacyMode()),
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
            const s = XW(n, (0, Ju.VI)(e.withName("AnthropicCompactionHandler.summarize")), !1).ctx,
              o = performance.now();
            eH.info(s, "[anthropic-compaction] summarize starting", {
              messageCount: t.length,
              modelId: this.modelId
            });
            try {
              const e = await Cl(this, s, t, r),
                n = bt(e.rawSummary.text, Ye.CODE, "compaction-summary", this.stateHandler.getPrivacyMode());
              return eH.info(s, "[anthropic-compaction] summarize completed", {
                summaryTextLength: e.rawSummary.text.length,
                fullReplacementMessagesCount: e.fullReplacementMessages.length,
                messagesActuallySummarizedCount: e.messagesActuallySummarized.length
              }), aH.increment(s, 1, {
                outcome: "success",
                errorKind: "Ok",
                ...tH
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
              const t = kl(e, {
                transientRetryDelayMs: 0
              }).errorType;
              throw aH.increment(s, 1, {
                outcome: "failed",
                errorKind: t,
                ...tH
              }), e;
            } finally {
              iH.histogram(s, performance.now() - o, tH);
            }
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            ZW(n);
          }
        }
      }
      function lH(e, t, ...r) {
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
      function uH(e) {
        return lH("Fragment", e);
      }
      function dH(e, t) {
        return lH(e, t);
      }
      const pH = "system_notification",
        mH = `</${pH}>`;
      function hH(e) {
        return !0 === e.isRootProjectConversation;
      }
      const fH = e => lH("System", e),
        gH = e => lH("User", e),
        yH = {
          System: fH,
          User: gH,
          Assistant: e => lH("Assistant", e),
          Tool: e => lH("Tool", e),
          Conversation: e => lH(uH, e),
          Fragment: uH
        };
      function wH(e, t = {}) {
        const r = new vH(t);
        return {
          messages: r.renderToMessages(e),
          metadata: r.metadata
        };
      }
      class vH {
        constructor(e) {
          this.metadata = {}, this.components = {
            ...yH,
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
      function _H(e, t) {
        return new vH(t || {}).renderContent(e);
      }
      var bH = r(73136);
      const SH = "cursor-cloud",
        kH = "request-app-secrets",
        xH = "._-/()@+~,=&#'!";
      [...xH].join(" "), new RegExp(`[^\\p{L}\\p{N}\\p{M} ${xH.replace(/[\\\]^-]/g, "\\$&")}]`, "u");
      function EH(e) {
        if ("user" !== e.role) return;
        const t = e.content;
        return "string" == typeof t ? t : Array.isArray(t) ? t.filter(e => null !== e && "object" == typeof e && "type" in e && "text" === e.type && "text" in e && "string" == typeof e.text).map(e => e.text).join("") : void 0;
      }
      const IH = ["system_notification", "agent_notification", "task_notification", "side_chat_boundary"],
        TH = /<(?:(\/)\s*([A-Za-z_][\w:.-]*)\s*>|([A-Za-z_][\w:.-]*)(?:\s[^<>]*?)?(\/)?>)/g;
      function CH(e) {
        const t = EH(e);
        if (void 0 === t || 0 === t.length) return !1;
        const r = [];
        for (const e of t.matchAll(TH)) {
          const [, t, n, s, o] = e;
          if (void 0 === t || void 0 === n) {
            if (void 0 !== s) {
              if (0 === r.length && IH.includes(s)) return !0;
              void 0 === o && r.push(s);
            }
          } else r[r.length - 1] === n && r.pop();
        }
        return !1;
      }
      const PH = "agent_message",
        AH = new Set(["goal", PH]),
        RH = /\ssource="([^"]*)"/;
      function MH(e) {
        const t = EH(e);
        if (void 0 === t || 0 === t.length) return;
        let r, n;
        const s = [];
        for (const e of t.matchAll(TH)) {
          const [o, i, a, c, l] = e,
            u = e.index ?? 0;
          if (void 0 !== i && void 0 !== a) {
            s[s.length - 1] === a && (s.pop(), 0 === s.length && void 0 !== n && (r = t.slice(n, u + o.length), n = void 0));
            continue;
          }
          if (void 0 === c) continue;
          const d = 0 === s.length && c === pH && AH.has(RH.exec(o)?.[1] ?? "");
          void 0 === l ? (d && (n = u), s.push(c)) : r = d ? o : r;
        }
        return void 0 !== n ? t.slice(n) : r;
      }
      function JH(e) {
        const t = function (e) {
          const t = e.providerOptions;
          return t?.cursor;
        }(e);
        return !0 === t?.isSummary || CH(e);
      }
      const OH = (e, t) => {
        if (e.length !== t.length) return !1;
        for (let r = 0; r < e.length; r++) if (e[r] !== t[r]) return !1;
        return !0;
      };
      function BH(e) {
        return e.filter(e => DG.rFE.has(e.providerIdentifier)).map(e => e.name);
      }
      function DH(e) {
        if (!e?.length) return;
        const t = e.find(e => e.includes("-browser_"));
        if (!t) return;
        const r = t.indexOf("-browser_");
        return r > 0 ? t.substring(0, r) : void 0;
      }
      var qH = r(19950),
        NH = r(90066);
      function FH(e) {
        return e.featureFlags?.geminiVideoAttachmentInlineMaxBytes ?? 15728640;
      }
      function UH(e) {
        return e.featureFlags?.geminiVideoAttachmentSignedUrlMaxBytes ?? 15728640;
      }
      function LH(e) {
        return e === Vc.Y.NO_TRAINING || e === Vc.Y.USAGE_DATA_TRAINING_ALLOWED || e === Vc.Y.USAGE_CODEBASE_TRAINING_ALLOWED;
      }
      function $H(e) {
        return !!e && e.toLowerCase().includes("gemini");
      }
      async function jH(e) {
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
      const GH = "\n\n[commit diff truncated due to size; run `git show <sha>` locally for the full output]";
      function zH(e) {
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
            a = s.length > i ? s.slice(0, i - 87) + GH : s,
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
      const WH = "\n\n[diff truncated due to size; run `git diff` locally for the full output]",
        HH = "\n\n[diff truncated due to size]",
        KH = "[diff omitted due to size constraints]";
      function VH(e, t, r) {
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
      function YH(e, t, r = HH) {
        if (t < 38) return "";
        if (t < r.length) return KH;
        const n = t - r.length;
        return n <= 0 ? KH : e.slice(0, n) + r;
      }