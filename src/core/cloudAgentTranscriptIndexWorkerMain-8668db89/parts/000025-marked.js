function marked(n, e) {
  return markedInstance.parse(n, e);
}
marked.options = marked.setOptions = function (n) {
  return markedInstance.setOptions(n), marked.defaults = markedInstance.defaults, changeDefaults(marked.defaults), marked;
}, marked.getDefaults = _getDefaults, marked.defaults = _defaults, marked.use = function (...n) {
  return markedInstance.use(...n), marked.defaults = markedInstance.defaults, changeDefaults(marked.defaults), marked;
}, marked.walkTokens = function (n, e) {
  return markedInstance.walkTokens(n, e);
}, marked.parseInline = markedInstance.parseInline, marked.Parser = _Parser, marked.parser = _Parser.parse, marked.Renderer = _Renderer, marked.TextRenderer = _TextRenderer, marked.Lexer = _Lexer, marked.lexer = _Lexer.lex, marked.Tokenizer = _Tokenizer, marked.Hooks = _Hooks, marked.parse = marked;
var options = marked.options,
  setOptions = marked.setOptions,
  use = marked.use,
  walkTokens = marked.walkTokens,
  parseInline = marked.parseInline,
  parse2 = marked,
  parser = _Parser.parse,
  lexer = _Lexer.lex,
  unescapeInfo = new Map([["&quot;", '"'], ["&nbsp;", " "], ["&amp;", "&"], ["&#39;", "'"], ["&lt;", "<"], ["&gt;", ">"]]);
function createPlainTextRenderer(n) {
  const e = new _Renderer();
  return e.code = ({
    text: t
  }) => escape(t), e.blockquote = ({
    text: t
  }) => t + `
`, e.html = n ? ({
    text: t
  }) => t : t => "", e.heading = function ({
    tokens: t
  }) {
    return this.parser.parseInline(t) + `
`;
  }, e.hr = () => "", e.list = function ({
    items: t
  }) {
    return t.map(a => this.listitem(a)).join(`
`) + `
`;
  }, e.listitem = ({
    text: t
  }) => t + `
`, e.paragraph = function ({
    tokens: t
  }) {
    return this.parser.parseInline(t) + `
`;
  }, e.table = function ({
    header: t,
    rows: a
  }) {
    return t.map(s => this.tablecell(s)).join(" ") + `
` + a.map(s => s.map(r => this.tablecell(r)).join(" ")).join(`
`) + `
`;
  }, e.tablerow = ({
    text: t
  }) => t, e.tablecell = function ({
    tokens: t
  }) {
    return this.parser.parseInline(t);
  }, e.strong = ({
    text: t
  }) => t, e.em = ({
    text: t
  }) => t, e.codespan = ({
    text: t
  }) => escape(t), e.br = t => `
`, e.del = ({
    text: t
  }) => t, e.image = t => "", e.text = ({
    text: t
  }) => t, e.link = ({
    text: t
  }) => t, e;
}
function withCodeBlockFences(n) {
  return n.code = ({
    text: e
  }) => `
\`\`\`
${escape(e)}
\`\`\`
`, n;
}
var plainTextRenderer = new Lazy(() => createPlainTextRenderer(!1)),
  plainTextWithCodeBlocksRenderer = new Lazy(() => withCodeBlockFences(createPlainTextRenderer(!1))),
  plainTextPreserveHtmlRenderer = new Lazy(() => createPlainTextRenderer(!0)),
  plainTextPreserveHtmlWithCodeBlocksRenderer = new Lazy(() => withCodeBlockFences(createPlainTextRenderer(!0)));
function selectRenderer(n, e) {
  return e ? n ? plainTextPreserveHtmlWithCodeBlocksRenderer.value : plainTextPreserveHtmlRenderer.value : n ? plainTextWithCodeBlocksRenderer.value : plainTextRenderer.value;
}
function render(n, e, t) {
  let a = n.value ?? "";
  return a.length > 1e5 && (a = `${a.substr(0, 1e5)}\u2026`), parse2(a, {
    async: !1,
    renderer: selectRenderer(e, t)
  }).toString().replace(/&(#\d+|[a-zA-Z]+);/g, r => unescapeInfo.get(r) ?? r).trim();
}
function renderMarkdownAsPlaintextPreservingHtml(n, e) {
  return render(n, e ?? !1, !0);
}
var CLOUD_TRANSCRIPT_SEARCHABLE_TEXT_VERSION = 4,
  MAX_VISIBLE_MESSAGES = 2e3,
  MAX_BLOB_READS = 1e4,
  MAX_CACHED_TRANSCRIPT_INPUT_BYTES = 16 * 1024 * 1024,
  encoder = new TextEncoder(),
  fatalDecoder = new TextDecoder("utf-8", {
    fatal: !0
  });
function decodeBlob(n, e) {
  if (n !== void 0) try {
    return e(n);
  } catch {
    return;
  }
}
function finish(n, e) {
  return n.missingBlob ? {
    kind: "cache-revision-partial"
  } : {
    kind: e,
    body: n.chunks.join("")
  };
}
async function readBlob(n, e) {
  if (n.blobReads >= MAX_BLOB_READS || n.inputBytes >= MAX_CACHED_TRANSCRIPT_INPUT_BYTES) return null;
  const t = await n.readBlob(e);
  return n.blobReads++, n.inputBytes += t?.byteLength ?? 0, n.inputBytes > MAX_CACHED_TRANSCRIPT_INPUT_BYTES ? null : t;
}
function appendMessage(n, e, t) {
  const a = renderMarkdownAsPlaintextPreservingHtml({
    value: t
  });
  if (a.length === 0) return !1;
  if (n.messageCount >= MAX_VISIBLE_MESSAGES) return !0;
  const s = n.chunks.length === 0 ? "" : `

`,
    r = `${e}:
`,
    o = `${r}${a}`,
    i = MAX_CONVERSATION_BODY_BYTES - n.outputBytes - s.length;
  if (i <= 0) return !0;
  const l = encoder.encode(o);
  let c = o;
  if (l.byteLength > i) {
    let m = i;
    for (; m > 0;) try {
      c = fatalDecoder.decode(l.subarray(0, m));
      break;
    } catch {
      m--;
    }
  }
  if (c.length <= r.length) return !0;
  const u = `${s}${c}`;
  return n.chunks.push(u), n.outputBytes += encoder.encode(u).byteLength, n.messageCount++, c.length !== o.length;
}
function visibleAssistantText(n, e) {
  if (!e) return n.message.case === "assistantMessage" ? n.message.value.text : void 0;
  const t = n.message.case === "toolCall" ? n.message.value.tool : void 0;
  if (!(t?.case !== "sendMessageToolCall" || t.value.result?.result.case !== "success" || t.value.args?.message.case !== "text")) return t.value.args.message.value.content.trim();
}
async function drain(n, e) {
  if (n.inputBytes > MAX_CACHED_TRANSCRIPT_INPUT_BYTES) return finish(n, "limit-partial");
  let t = !1;
  for (;;) {
    if (t && performance.now() >= e) return {
      kind: "paused",
      cursor: {
        resume: o => drain(n, o)
      }
    };
    const a = n.position;
    if (a.kind === "turn") {
      if (a.turnIndex < 0) return finish(n, "complete");
      const o = await readBlob(n, n.state.turns[a.turnIndex]);
      if (o === null) return finish(n, "limit-partial");
      t = !0;
      const i = decodeBlob(o, l => ConversationTurnStructure.fromBinary(l));
      i?.turn.case === "agentConversationTurn" ? n.position = {
        kind: "content",
        turnIndex: a.turnIndex,
        turn: i.turn.value,
        stepIndex: i.turn.value.steps.length - 1
      } : (i === void 0 && (n.missingBlob = !0), n.position = {
        kind: "turn",
        turnIndex: a.turnIndex - 1
      });
      continue;
    }
    if (a.stepIndex >= 0) {
      const o = await readBlob(n, a.turn.steps[a.stepIndex]);
      if (o === null) return finish(n, "limit-partial");
      t = !0, n.position = {
        ...a,
        stepIndex: a.stepIndex - 1
      };
      const i = decodeBlob(o, l => ConversationStep.fromBinary(l));
      if (i === void 0) n.missingBlob = !0;else {
        const l = visibleAssistantText(i, n.state.isRootProjectConversation === !0);
        if (l !== void 0 && appendMessage(n, "assistant", l)) return finish(n, "limit-partial");
      }
      continue;
    }
    if (n.position = {
      kind: "turn",
      turnIndex: a.turnIndex - 1
    }, a.turn.userMessage.length === 0) continue;
    const s = await readBlob(n, a.turn.userMessage);
    if (s === null) return finish(n, "limit-partial");
    t = !0;
    const r = decodeBlob(s, o => UserMessage.fromBinary(o));
    if (r === void 0) n.missingBlob = !0;else if (appendMessage(n, "user", r.text)) return finish(n, "limit-partial");
  }
}
function hydrateCachedTranscriptBody({
  state: n,
  stateRecordByteLength: e,
  deadlineAt: t,
  readBlob: a
}) {
  return drain({
    state: n,
    readBlob: a,
    position: {
      kind: "turn",
      turnIndex: n.turns.length - 1
    },
    chunks: [],
    messageCount: 0,
    outputBytes: 0,
    blobReads: 0,
    inputBytes: e,
    missingBlob: !1
  }, t);
}
var CLOUD_TRANSCRIPT_INDEX_IDLE_DRAIN_BUDGET_MS = 100,
  CLOUD_AGENT_TRANSCRIPT_INDEX_WORKER_HOST_CHANNEL = "cloudAgentTranscriptIndexWorkerHost";
function wholeCodePointPrefixEnd(n, e) {
  if (e <= 0) return 0;
  if (e >= n.length) return n.length;
  const t = n.charCodeAt(e - 1),
    a = n.charCodeAt(e);
  return t >= 55296 && t <= 56319 && a >= 56320 && a <= 57343 ? e - 1 : e;
}
function truncateBodyToEnvelopeLimit(n, e) {
  if (cloudCacheBodyEnvelopeByteLength({
    scope: n,
    conversations: [e]
  }) <= MAX_CLOUD_CACHE_BODY_PAYLOAD_BYTES) return e;
  let t = 0,
    a = e.body.length,
    s = 0;
  for (; t <= a;) {
    const r = Math.floor((t + a) / 2),
      o = wholeCodePointPrefixEnd(e.body, r),
      i = {
        ...e,
        body: e.body.slice(0, o)
      };
    cloudCacheBodyEnvelopeByteLength({
      scope: n,
      conversations: [i]
    }) <= MAX_CLOUD_CACHE_BODY_PAYLOAD_BYTES ? (s = Math.max(s, o), t = r + 1) : a = r - 1;
  }
  return {
    ...e,
    body: e.body.slice(0, s)
  };
}
function create(n) {
  return new CloudAgentTranscriptIndexWorker(n.getChannel(CLOUD_AGENT_TRANSCRIPT_INDEX_WORKER_HOST_CHANNEL));
}
var CloudAgentTranscriptIndexWorker = class extends Disposable {
  constructor(n, e = openCloudAgentCacheDatabase, t = () => performance.now()) {
    super(), this.host = n, this.openDatabase = e, this.now = t, this.utilityStore = this._register(new MutableDisposable()), this.queue = [], this.operations = new Sequencer(), this.incompleteFingerprints = new Map();
  }
  async $attachUtilityPort(n) {
    if (this._store.isDisposed) {
      n.close();
      return;
    }
    this.disposeUtility(this.utility);
    const e = new DisposableStore(),
      a = e.add(new Client2(n, "cloud-transcript-index-worker")).getChannel(ConversationSearchProcessChannels.search),
      s = () => {
        this.utility === a && (this.disposeUtility(a), this.requestUtilityPort());
      };
    n.addEventListener("close", s), e.add(toDisposable(() => n.removeEventListener("close", s))), e.add(a.listen("indexReset")(() => {
      this.utility === a && (this.activeScope = void 0, this.queue = [], this.incompleteFingerprints.clear(), this.host.$requestReconcile().catch(() => {}));
    })), this.utilityStore.value = e, this.utility = a;
    try {
      if ((await a.call("ping")) !== "pong") throw new Error("Conversation search utility handshake failed");
    } catch (r) {
      throw this.disposeUtility(a), r;
    }
  }
  $reconcile(n) {
    return this.operations.queue(async () => (this.activeScope !== n.scope && this.incompleteFingerprints.clear(), this.activeScope = n.scope, this.queue = [], await this.callUtility("replaceCloudCacheMetadata", n), this.queue = await this.collectStaleTranscripts(n.scope, n.conversations.map(e => e.conversationId)), {
      hasMore: this.queue.length > 0
    }));
  }
  $refreshCandidateStatuses(n) {
    return this.operations.queue(async () => {
      if (this.activeScope !== n.scope) throw new Error("Cloud transcript candidate refresh scope is not active");
      const e = [...new Set(n.conversationIds)],
        t = new Set(e),
        a = await this.collectStaleTranscripts(n.scope, e);
      return this.queue = [...a, ...this.queue.filter(s => !t.has(s.conversationId))], {
        hasMore: this.queue.length > 0
      };
    });
  }
  $drainNextPayload() {
    return this.operations.queue(() => this.drainNextPayload());
  }
  async drainNextPayload() {
    const n = this.activeScope;
    if (n === void 0 || this.queue.length === 0) return {
      hasMore: !1,
      committedBodyCount: 0
    };
    const e = this.now() + CLOUD_TRANSCRIPT_INDEX_IDLE_DRAIN_BUDGET_MS,
      t = [];
    let a = 0,
      s = !1;
    for (const r of this.queue.slice(0, MAX_CLOUD_CACHE_RECORDS_PER_COMMAND)) {
      if (s && this.now() >= e) break;
      s ||= r.hydration.kind !== "ready";
      const o = await this.hydrateQueuedTranscript(r, e);
      if (o.kind === "consumed") {
        a++;
        continue;
      }
      if (o.kind === "paused") break;
      let i = o.conversation;
      if (cloudCacheBodyEnvelopeByteLength({
        scope: n,
        conversations: [...t, i]
      }) > MAX_CLOUD_CACHE_BODY_PAYLOAD_BYTES) {
        if (t.length > 0) break;
        i = truncateBodyToEnvelopeLimit(n, i), t.push(i), a++;
        break;
      }
      if (t.push(i), a++, this.now() >= e) break;
    }
    if (t.length === 0) return this.queue.splice(0, a), {
      hasMore: this.queue.length > 0,
      committedBodyCount: 0
    };
    try {
      await this.callUtility("upsertCloudCacheBodies", {
        scope: n,
        conversations: t
      });
    } catch {
      return this.queue = this.queue.filter(r => this.incompleteFingerprints.get(r.conversationId) !== r.fingerprint), {
        hasMore: this.queue.length > 0,
        committedBodyCount: 0
      };
    }
    this.queue.splice(0, a);
    for (const r of t) this.incompleteFingerprints.delete(r.conversationId);
    return {
      hasMore: this.queue.length > 0,
      committedBodyCount: t.length
    };
  }
  async hydrateQueuedTranscript(n, e) {
    if (n.hydration.kind === "ready") return {
      kind: "ready",
      conversation: {
        conversationId: n.conversationId,
        fingerprint: n.fingerprint,
        body: n.hydration.body
      }
    };
    let t;
    if (n.hydration.kind === "paused") t = await n.hydration.cursor.resume(e);else {
      const a = await this.readStateForHydration(n);
      switch (a.kind) {
        case "changed":
          return this.host.$requestReconcile().catch(() => {}), {
            kind: "consumed"
          };
        case "unavailable":
          t = {
            kind: "cache-revision-partial"
          };
          break;
        case "oversized":
          t = {
            kind: "limit-partial",
            body: ""
          };
          break;
        case "decoded":
          t = await hydrateCachedTranscriptBody({
            state: a.cached.state,
            stateRecordByteLength: n.stateRecordByteLength,
            deadlineAt: e,
            readBlob: s => this.readBlob(n.conversationId, s)
          });
          break;
      }
    }
    switch (t.kind) {
      case "complete":
      case "limit-partial":
        return n.hydration = {
          kind: "ready",
          body: t.body
        }, {
          kind: "ready",
          conversation: {
            conversationId: n.conversationId,
            fingerprint: n.fingerprint,
            body: t.body
          }
        };
      case "cache-revision-partial":
        return this.incompleteFingerprints.set(n.conversationId, n.fingerprint), {
          kind: "consumed"
        };
      case "paused":
        return n.hydration = {
          kind: "paused",
          cursor: t.cursor
        }, {
          kind: "paused"
        };
    }
  }
  async collectStaleTranscripts(n, e) {
    const t = [];
    for (let a = 0; a < e.length; a += MAX_CLOUD_CACHE_RECORDS_PER_COMMAND) {
      const s = e.slice(a, a + MAX_CLOUD_CACHE_RECORDS_PER_COMMAND),
        r = await this.readManifests(s),
        o = new Map();
      for (const c of s) {
        const u = r.get(c);
        if (u === void 0) {
          this.incompleteFingerprints.delete(c);
          continue;
        }
        const m = await u.fingerprint;
        o.set(c, {
          conversationId: c,
          stateRecordByteLength: u.stateRecordByteLength,
          fingerprint: m,
          hydration: {
            kind: "pending"
          }
        });
      }
      const i = await this.callUtility("getCloudCacheBodyStatus", {
          scope: n,
          candidates: s.map(c => {
            const u = o.get(c);
            return u === void 0 ? {
              kind: "unavailable",
              conversationId: c
            } : {
              kind: "available",
              conversationId: c,
              fingerprint: u.fingerprint
            };
          })
        }),
        l = new Set(i.staleConversationIds);
      for (const c of o.values()) l.has(c.conversationId) && this.incompleteFingerprints.get(c.conversationId) !== c.fingerprint && t.push(c);
    }
    return t;
  }
  async readManifests(n) {
    const e = await this.getDatabase();
    return new Promise((t, a) => {
      const s = e.transaction([CLOUD_AGENT_CACHE_STORES.states, CLOUD_AGENT_CACHE_STORES.revisions], "readonly"),
        r = s.objectStore(CLOUD_AGENT_CACHE_STORES.states),
        o = s.objectStore(CLOUD_AGENT_CACHE_STORES.revisions),
        i = new Map(),
        l = c => {
          const u = n[c];
          if (u === void 0) return;
          const m = r.get(u);
          m.onsuccess = () => {
            const d = measureCloudAgentCacheStateBytes(m.result),
              g = d === void 0 ? void 0 : inspectCloudAgentCacheState(m.result),
              k = o.get(u);
            k.onsuccess = () => {
              if (g !== void 0 && d !== void 0) {
                const y = k.result;
                i.set(u, {
                  stateRecordByteLength: d,
                  fingerprint: this.fingerprint(g, typeof y == "string" && y.length > 0 ? y : void 0)
                });
              }
              l(c + 1);
            };
          };
        };
      l(0), s.oncomplete = () => t(i), s.onerror = () => a(s.error), s.onabort = () => a(s.error);
    });
  }
  async readStateForHydration(n) {
    const t = (await this.getDatabase()).transaction([CLOUD_AGENT_CACHE_STORES.states, CLOUD_AGENT_CACHE_STORES.revisions], "readonly"),
      a = t.objectStore(CLOUD_AGENT_CACHE_STORES.states).get(n.conversationId),
      s = t.objectStore(CLOUD_AGENT_CACHE_STORES.revisions).get(n.conversationId),
      [r, o] = await Promise.all([this.requestResult(a), this.requestResult(s)]),
      i = measureCloudAgentCacheStateBytes(r);
    if (i === void 0) return {
      kind: "unavailable"
    };
    const l = inspectCloudAgentCacheState(r);
    if (l === void 0) return {
      kind: "unavailable"
    };
    const c = typeof o == "string" && o.length > 0 ? o : void 0,
      u = await this.fingerprint(l, c);
    if (i !== n.stateRecordByteLength || u !== n.fingerprint) return {
      kind: "changed"
    };
    if (i >= MAX_CACHED_TRANSCRIPT_INPUT_BYTES) return {
      kind: "oversized"
    };
    const m = decodeCloudAgentCacheState(r);
    return m === void 0 ? {
      kind: "unavailable"
    } : {
      kind: "decoded",
      cached: m
    };
  }
  async readBlob(n, e) {
    const s = (await this.getDatabase()).transaction(CLOUD_AGENT_CACHE_STORES.blobs, "readonly").objectStore(CLOUD_AGENT_CACHE_STORES.blobs).get(makeCloudAgentCacheBlobKey(n, e)),
      r = await this.requestResult(s);
    return r instanceof ArrayBuffer ? new Uint8Array(r) : r instanceof Uint8Array ? r : void 0;
  }
  requestResult(n) {
    return new Promise((e, t) => {
      n.onsuccess = () => e(n.result), n.onerror = () => t(n.error);
    });
  }
  fingerprint(n, e) {
    const t = `v${CLOUD_TRANSCRIPT_SEARCHABLE_TEXT_VERSION}\0${n.offsetKey}\0${n.savedAt?.toString() ?? "legacy"}`;
    return getSha256Hash(e === void 0 ? t : `${t}\0${e}`);
  }
  async callUtility(n, e) {
    this.utility === void 0 && (await this.requestUtilityPort());
    const t = this.utility;
    if (t === void 0) throw new Error("Conversation search utility port is unavailable");
    try {
      return await t.call(n, [e]);
    } catch (a) {
      throw this.disposeUtility(t), await this.requestUtilityPort().catch(() => {}), a;
    }
  }
  requestUtilityPort() {
    return this.utilityPortRequest ??= this.host.$requestUtilityPort().finally(() => {
      this.utilityPortRequest = void 0;
    }), this.utilityPortRequest;
  }
  disposeUtility(n) {
    n === void 0 || this.utility !== n || (this.utility = void 0, this.utilityStore.clear());
  }
  getDatabase() {
    return this.databasePromise ??= this.openDatabase(), this.databasePromise;
  }
  dispose() {
    this.queue = [], this.activeScope = void 0, this.incompleteFingerprints.clear(), this.disposeUtility(this.utility), this.databasePromise?.then(n => n.close()).catch(() => {}), this.databasePromise = void 0, super.dispose();
  }
};
bootstrapWebWorker(create);