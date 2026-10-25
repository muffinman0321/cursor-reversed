function parseInlineTable(ctx) {
  let startPtr = ctx.p++;
  let res = Object.create(null);
  let seen = new Set();
  let c;
  while (ctx.p < ctx.s.length) {
    skipVoid(ctx);
    if ((c = ctx.s.charCodeAt(ctx.p)) === 125) {
      ctx.p++;
      return res;
    }
    let k2;
    let t = res;
    let hasOwn = false;
    let errPtr = ctx.p;
    let key = parseKey(ctx);
    for (let i = 0; i < key.length; i++) {
      if (i) t = hasOwn ? t[k2] : t[k2] = Object.create(null);
      k2 = key[i];
      if ((hasOwn = Object.hasOwn(t, k2)) && (typeof t[k2] !== "object" || seen.has(t[k2]))) {
        TomlError.x("trying to redefine an already defined value", ctx, errPtr);
      }
      let unsafe = k2 === "__proto__";
      if (ctx.uk && (unsafe || k2 === "constructor")) {
        t = ctx.uk !== 1 && TomlError.x("document contains an unsafe property", ctx, errPtr);
        break;
      }
      if (!hasOwn && unsafe) {
        Object.defineProperty(t, k2, {
          enumerable: true,
          configurable: true,
          writable: true
        });
      }
    }
    if (hasOwn) {
      TomlError.x("trying to redefine an already defined value", ctx, errPtr);
    }
    skipVoid(ctx, true, true);
    let value = extractValue(ctx, 125);
    if (t && typeof (t[k2] = value) === "object") seen.add(value);
    skipVoid(ctx);
    if ((c = ctx.s.charCodeAt(ctx.p++)) === 125) {
      return res;
    }
    if (c !== 44) TomlError.x("expected comma or end of structure", ctx, ctx.p - 1);
  }
  TomlError.x("unfinished table", ctx, startPtr);
}
function parseArray(ctx) {
  let startPtr = ctx.p++;
  let res = [];
  let c;
  while (ctx.p < ctx.s.length) {
    skipVoid(ctx);
    if ((c = ctx.s.charCodeAt(ctx.p)) === 93) {
      ctx.p++;
      return res;
    }
    res.push(extractValue(ctx, 93));
    skipVoid(ctx);
    if ((c = ctx.s.charCodeAt(ctx.p++)) === 93) {
      return res;
    }
    if (c !== 44) TomlError.x("expected comma or end of structure", ctx, ctx.p - 1);
  }
  TomlError.x("unfinished array", ctx, startPtr);
}
var init_struct = __esm({
  "../../node_modules/.pnpm/smol-toml@1.9.0/node_modules/smol-toml/dist/struct.js"() {
    init_primitive();
    init_extract();
    init_util2();
    init_error();
  }
});
function peekTable(ctx, key, table, meta, type2) {
  let t = table;
  let m2 = meta;
  let k2;
  let hasOwn = false;
  let state;
  for (let i = 0; i < key.length; i++) {
    if (i) {
      t = hasOwn ? t[k2] : t[k2] = Object.create(null);
      m2 = (state = m2[k2]).c;
      if (type2 === 0 && (state.t === 1 || state.t === 2)) {
        return null;
      }
      if (state.t === 2) {
        let l = t.length - 1;
        t = t[l];
        m2 = m2[l].c;
      }
    }
    k2 = key[i];
    if ((hasOwn = Object.hasOwn(t, k2)) && m2[k2]?.t === 0 && m2[k2]?.d) {
      return null;
    }
    if (!hasOwn) {
      let unsafe = k2 === "__proto__";
      if (ctx.uk && (unsafe || k2 === "constructor")) return false;
      if (unsafe) {
        Object.defineProperty(t, k2, {
          enumerable: true,
          configurable: true,
          writable: true
        });
        Object.defineProperty(m2, k2, {
          enumerable: true,
          configurable: true,
          writable: true
        });
      }
      m2[k2] = {
        t: i < key.length - 1 && type2 === 2 ? 3 : type2,
        d: false,
        i: 0,
        c: Object.create(null)
      };
    }
  }
  state = m2[k2];
  if (state.t !== type2 && !(type2 === 1 && state.t === 3)) {
    return null;
  }
  if (type2 === 2) {
    if (!state.d) {
      state.d = true;
      t[k2] = [];
    }
    t[k2].push(t = Object.create(null));
    state.c[state.i++] = state = {
      t: 1,
      d: false,
      i: 0,
      c: Object.create(null)
    };
  }
  if (state.d) {
    return null;
  }
  state.d = true;
  if (type2 === 1) {
    t = hasOwn ? t[k2] : t[k2] = Object.create(null);
  } else if (type2 === 0 && hasOwn) {
    return null;
  }
  return [k2, t, state.c];
}
function validateTablePeek(ctx, peek, ptr) {
  if (peek === null || ctx.uk === 2) TomlError.x(peek === null ? "trying to redefine an already defined table or value" : "document contains an unsafe property", ctx, ptr);
}
function parse3(toml, options2 = {}) {
  let ctx = {
    s: toml,
    p: 0,
    d: options2.maxDepth ?? 1e3,
    bi: options2.integersAsBigInt ?? false,
    ld: options2.useLegacyDate ?? true,
    uk: options2.unsafeKeyBehaviour === "throw" ? 2 : options2.unsafeKeyBehaviour === "drop" ? 1 : 0
  };
  let res = Object.create(null);
  let meta = Object.create(null);
  let tmp;
  let skipping = false;
  let tbl = res;
  let m2 = meta;
  if (toml.charCodeAt(0) === 65279) ctx.p++;
  skipVoid(ctx);
  while (ctx.p < toml.length) {
    if (toml.charCodeAt(ctx.p) === 91) {
      let isTableArray = toml.charCodeAt(++ctx.p) === 91;
      tmp = ctx.p += +isTableArray;
      skipping = false;
      let k2 = parseKey(ctx, 93);
      if (isTableArray) {
        if (toml.charCodeAt(ctx.p) !== 93) {
          TomlError.x("expected end of table array declaration", ctx);
        }
        ctx.p++;
      }
      let p2 = peekTable(ctx, k2, res, meta, isTableArray ? 2 : 1);
      if (!p2) {
        validateTablePeek(ctx, p2, tmp);
        skipping = true;
      } else {
        m2 = p2[2];
        tbl = p2[1];
      }
    } else {
      tmp = ctx.p;
      let k2 = parseKey(ctx);
      let p2 = peekTable(ctx, k2, tbl, m2, 0);
      if (!p2 && !skipping) validateTablePeek(ctx, p2, tmp);
      skipVoid(ctx, true, true);
      let v2 = extractValue(ctx, void 0);
      if (p2 && !skipping) p2[1][p2[0]] = v2;
    }
    skipVoid(ctx, true);
    if (ctx.p < toml.length && (tmp = toml.charCodeAt(ctx.p)) !== 10 && (tmp !== 13 || toml.charCodeAt(ctx.p + 1) !== 10)) {
      TomlError.x("each key-value declaration must be followed by an end-of-line", ctx);
    }
    skipVoid(ctx);
  }
  return res;
}
var init_parse = __esm({
  "../../node_modules/.pnpm/smol-toml@1.9.0/node_modules/smol-toml/dist/parse.js"() {
    init_struct();
    init_extract();
    init_util2();
    init_error();
  }
});
var HAS_WELLFORMED;
var init_stringify = __esm({
  "../../node_modules/.pnpm/smol-toml@1.9.0/node_modules/smol-toml/dist/stringify.js"() {
    HAS_WELLFORMED = !!"".isWellFormed;
  }
});
var init_dist10 = __esm({
  "../../node_modules/.pnpm/smol-toml@1.9.0/node_modules/smol-toml/dist/index.js"() {
    init_parse();
    init_stringify();
    init_date();
    init_error();
  }
});
function isRecord2(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function field(value, key) {
  if (value === null || typeof value !== "object") {
    return void 0;
  }
  if (!Object.prototype.propertyIsEnumerable.call(value, key)) {
    return void 0;
  }
  const descriptor = Object.getOwnPropertyDescriptor(value, key);
  return descriptor?.get === void 0 ? descriptor?.value : descriptor.get.call(value);
}
var init_unknown_value = __esm({
  "../agent-host/dist/agentAdapter/provider-runtime/unknown-value.js"() {
    "use strict";
  }
});
function nonEmpty(value) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : void 0;
}
function isPrivateInferenceShorthandRequested(env) {
  return SHORTHAND_ENV_VARS.some(name17 => nonEmpty(env[name17]) !== void 0);
}
function fail(message) {
  throw new PrivateInferenceConfigError(`Private inference config: ${message}`);
}
function notATable(value) {
  return value === null || typeof value !== "object" || Array.isArray(value);
}
function tableEntries(value, message) {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    fail(message);
  }
  return Object.entries(value);
}
function optionalString(value, fieldName) {
  if (value === void 0) {
    return void 0;
  }
  if (typeof value !== "string" || value.trim() === "") {
    fail(`${fieldName} must be a non-empty string`);
  }
  return value.trim();
}
function optionalPositiveInteger(value, fieldName) {
  if (value === void 0) {
    return void 0;
  }
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value <= 0) {
    fail(`${fieldName} must be a positive integer`);
  }
  return value;
}
function optionalBoolean(value, fieldName) {
  if (value === void 0) {
    return void 0;
  }
  if (typeof value !== "boolean") {
    fail(`${fieldName} must be a boolean`);
  }
  return value;
}
function parseHeaders(value, fieldName) {
  if (value === void 0) {
    return void 0;
  }
  const headers = {};
  for (const [key, entry] of tableEntries(value, `${fieldName} must be a table of string values`)) {
    if (typeof entry !== "string") {
      fail(`${fieldName} must be a table of string values`);
    }
    headers[key] = entry;
  }
  return headers;
}
function parseEnvKeys(value, fieldName) {
  if (value === void 0) {
    return void 0;
  }
  const raw = Array.isArray(value) ? value : [value];
  if (raw.length === 0) {
    fail(`${fieldName} must name at least one environment variable`);
  }
  return raw.map(entry => {
    if (typeof entry !== "string" || entry.trim() === "") {
      fail(`${fieldName} must be an environment variable name or a list of names`);
    }
    return entry.trim();
  });
}
function collectPrivateInferenceEnvKeyNames(content) {
  if (content === void 0 || content.length === 0) {
    return [];
  }
  try {
    const names3 = [];
    collectEnvKeyNamesFromValue(parse3(content), names3);
    return names3;
  } catch {
    return collectEnvKeyNamesFromUnparsedToml(content);
  }
}
function collectEnvKeyNamesFromUnparsedToml(content) {
  const names3 = [];
  const seen = new Set();
  const assignment = /(?:^|[^A-Za-z0-9_])["']?env_key["']?[^\S\r\n]*=/g;
  for (const match2 of content.matchAll(assignment)) {
    const matchIndex = match2.index;
    const tokenOffset = match2[0].indexOf("env_key");
    const tokenIndex = matchIndex + (tokenOffset === -1 ? 0 : tokenOffset);
    if (isTomlCommentBefore(content, tokenIndex)) {
      continue;
    }
    for (const name17 of readUnparsedEnvKeyNames(content, matchIndex + match2[0].length)) {
      if (seen.has(name17)) {
        continue;
      }
      seen.add(name17);
      names3.push(name17);
    }
  }
  return names3;
}
function firstUnquotedHash(line) {
  let quote;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (quote === '"') {
      if (ch === "\\") {
        i++;
        continue;
      }
      if (ch === '"') {
        quote = void 0;
      }
      continue;
    }
    if (quote === "'") {
      if (ch === "'") {
        quote = void 0;
      }
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      continue;
    }
    if (ch === "#") {
      return i;
    }
  }
  return -1;
}
function isTomlCommentBefore(content, index) {
  const lineBreak = content.lastIndexOf("\n", index - 1);
  const lineStart = lineBreak === -1 ? 0 : lineBreak + 1;
  return firstUnquotedHash(content.slice(lineStart, index)) !== -1;
}
function readUnparsedEnvKeyNames(content, start) {
  const valueStart = skipTomlWhitespace(content, start);
  const raw = stripTomlComments(readUnparsedEnvKeyRaw(content, valueStart));
  const quoted = quotedTomlStrings(raw);
  if (quoted.length > 0) {
    return quoted;
  }
  const bare = /^[A-Za-z_][A-Za-z0-9_]*/.exec(raw.trim());
  if (bare === null || bare[0] === "true" || bare[0] === "false") {
    return [];
  }
  return [bare[0]];
}
function readUnparsedEnvKeyRaw(content, start) {
  if (content[start] !== "[") {
    const lineEnd = content.indexOf("\n", start);
    return content.slice(start, lineEnd === -1 ? content.length : lineEnd);
  }
  let i = start + 1;
  let end = i;
  while (i < content.length) {
    const ch = content[i];
    if (ch === "]") {
      return content.slice(start, i + 1);
    }
    if (ch === '"' || ch === "'") {
      const next = indexAfterQuoted(content, i);
      if (next <= i) {
        break;
      }
      end = next;
      i = next;
      continue;
    }
    if (ch === "\n") {
      const next = skipTomlWhitespace(content, i + 1);
      const ahead = content[next];
      if (ahead !== '"' && ahead !== "'" && ahead !== "," && ahead !== "]" && ahead !== "#" && ahead !== void 0) {
        break;
      }
    }
    i++;
    end = i;
  }
  return content.slice(start, end);
}
function indexAfterQuoted(content, start) {
  const quote = content[start];
  if (quote !== '"' && quote !== "'") {
    return start;
  }
  for (let i = start + 1; i < content.length; i++) {
    const ch = content[i];
    if (ch === "\n") {
      return start;
    }
    if (quote === '"' && ch === "\\") {
      i++;
      continue;
    }
    if (ch === quote) {
      return i + 1;
    }
  }
  return start;
}
function stripTomlComments(raw) {
  return raw.split("\n").map(line => {
    const hash = firstUnquotedHash(line);
    return hash === -1 ? line : line.slice(0, hash);
  }).join("\n");
}
function quotedTomlStrings(raw) {
  const names3 = [];
  const quoted = /"((?:\\.|[^"\\\n])*)"|'([^'\n]*)'/g;
  for (const match2 of raw.matchAll(quoted)) {
    const basic = match2[1];
    const literal3 = match2[2];
    const value = basic !== void 0 ? unescapeTomlBasicString(basic) : literal3;
    if (value === void 0) {
      continue;
    }
    const name17 = value.trim();
    if (name17.length > 0) {
      names3.push(name17);
    }
  }
  return names3;
}
function skipTomlWhitespace(content, start) {
  let i = start;
  while (i < content.length && (content[i] === " " || content[i] === "	" || content[i] === "\n" || content[i] === "\r")) {
    i++;
  }
  return i;
}
function unescapeTomlBasicString(value) {
  return value.replace(/\\(.)/g, (_match, escaped) => {
    switch (escaped) {
      case "n":
        return "\n";
      case "t":
        return "	";
      case "r":
        return "\r";
      case '"':
      case "\\":
        return escaped;
      default:
        return escaped;
    }
  });
}
function collectEnvKeyNamesFromValue(value, names3) {
  if (Array.isArray(value)) {
    for (const entry of value) {
      collectEnvKeyNamesFromValue(entry, names3);
    }
    return;
  }
  if (value === null || typeof value !== "object") {
    return;
  }
  const envKey = field(value, "env_key");
  if (envKey !== void 0) {
    const raw = Array.isArray(envKey) ? envKey : [envKey];
    for (const entry of raw) {
      if (typeof entry !== "string") {
        continue;
      }
      const name17 = entry.trim();
      if (name17.length > 0) {
        names3.push(name17);
      }
    }
  }
  for (const entry of Object.values(value)) {
    collectEnvKeyNamesFromValue(entry, names3);
  }
}
function mergeHeaders(...layers) {
  const merged = new Map();
  for (const layer of layers) {
    for (const [name17, value] of Object.entries(layer ?? {})) {
      merged.set(name17.toLowerCase(), [name17, value]);
    }
  }
  return merged.size === 0 ? void 0 : Object.fromEntries(merged.values());
}
function parseGatewaySettings(table, scope) {
  for (const {
    key,
    reason
  } of REJECTED_GATEWAY_KEYS) {
    if (field(table, key) !== void 0) {
      fail(`${scope}.${key} is not supported \u2014 ${reason}`);
    }
  }
  return {
    baseUrl: optionalString(field(table, "base_url"), `${scope}.base_url`),
    apiBaseUrl: optionalString(field(table, "api_base_url"), `${scope}.api_base_url`),
    apiBackend: optionalString(field(table, "api_backend"), `${scope}.api_backend`),
    envKeys: parseEnvKeys(field(table, "env_key"), `${scope}.env_key`),
    headers: parseHeaders(field(table, "extra_headers"), `${scope}.extra_headers`),
    authProvider: optionalString(field(table, "auth_provider"), `${scope}.auth_provider`),
    inlineAuthHelper: scope.startsWith("model_providers.") ? parseAuthHelperTable(field(table, "auth"), `${scope}.auth`) : void 0
  };
}
function inheritGatewayUrl(own, provider) {
  return own.apiBaseUrl ?? provider?.apiBaseUrl ?? own.baseUrl ?? provider?.baseUrl;
}
function parseAuthHelperTable(value, scope) {
  if (value === void 0) {
    return void 0;
  }
  if (notATable(value)) {
    fail(`${scope} must be a table`);
  }
  const command = optionalString(field(value, "command"), `${scope}.command`);
  if (command === void 0) {
    fail(`${scope}.command is required`);
  }
  const args = parseStringList(field(value, "args"), `${scope}.args`);
  const tokenTtlSecs = optionalPositiveInteger(field(value, "token_ttl_secs"), `${scope}.token_ttl_secs`);
  const timeoutSecs = optionalPositiveInteger(field(value, "timeout_secs"), `${scope}.timeout_secs`);
  return {
    command,
    ...(args === void 0 ? {} : {
      args
    }),
    ...(tokenTtlSecs === void 0 ? {} : {
      tokenTtlSecs
    }),
    ...(timeoutSecs === void 0 ? {} : {
      timeoutSecs: Math.min(HELPER_TIMEOUT_SECS_MAX, Math.max(HELPER_TIMEOUT_SECS_MIN, timeoutSecs))
    })
  };
}
function parseStringList(value, scope) {
  if (value === void 0) {
    return void 0;
  }
  if (!Array.isArray(value) || !value.every(item => typeof item === "string")) {
    fail(`${scope} must be an array of strings`);
  }
  return value;
}
function parseTomlEffortRungs(value, scope) {
  if (value === void 0) {
    return void 0;
  }
  const shape = `${scope} must be a non-empty list of [[${scope}]] rungs (id, optional value, label, default)`;
  if (!Array.isArray(value)) {
    fail(shape);
  }
  const seen = new Set();
  let flaggedDefault;
  const tiers = value.map((entry, index) => {
    const rung = `${scope}[${index}]`;
    if (notATable(entry)) {
      fail(`${rung} must be a table`);
    }
    const id = optionalString(field(entry, "id"), `${rung}.id`);
    if (id === void 0) {
      fail(`${rung}.id is required`);
    }
    if (seen.has(id)) {
      fail(`${scope} lists rung "${id}" more than once`);
    }
    seen.add(id);
    if (optionalBoolean(field(entry, "default"), `${rung}.default`)) {
      if (flaggedDefault !== void 0) {
        fail(`${scope} flags more than one rung default = true`);
      }
      flaggedDefault = id;
    }
    const label = optionalString(field(entry, "label"), `${rung}.label`);
    return {
      id,
      value: optionalString(field(entry, "value"), `${rung}.value`) ?? id,
      ...(label === void 0 ? {} : {
        label
      })
    };
  });
  const first = tiers[0];
  if (first === void 0) {
    fail(shape);
  }
  return {
    tiers,
    firstId: first.id,
    flaggedDefault
  };
}
function parseTomlReasoning(table, scope, globalDefault) {
  const supported2 = optionalBoolean(field(table, "supports_reasoning_effort"), `${scope}.supports_reasoning_effort`);
  const rungs = parseTomlEffortRungs(field(table, "reasoning_efforts"), `${scope}.reasoning_efforts`);
  const declaredDefault = optionalString(field(table, "reasoning_effort"), `${scope}.reasoning_effort`);
  if (supported2 === false) {
    if (rungs !== void 0 || declaredDefault !== void 0) {
      fail(`${scope}.supports_reasoning_effort = false contradicts its reasoning_efforts / reasoning_effort \u2014 drop one`);
    }
    return {
      kind: "off"
    };
  }
  const flaggedDefault = rungs?.flaggedDefault;
  if (flaggedDefault !== void 0 && declaredDefault !== void 0 && flaggedDefault !== declaredDefault) {
    fail(`${scope}.reasoning_effort = "${declaredDefault}" disagrees with the rung flagged default = true ("${flaggedDefault}")`);
  }
  const defaultTierId = flaggedDefault ?? declaredDefault ?? globalDefault;
  if (rungs !== void 0) {
    const tierIds = rungs.tiers.map(tier => tier.id);
    if (defaultTierId !== void 0 && !tierIds.includes(defaultTierId)) {
      fail(`${scope}.reasoning_effort "${defaultTierId}" is not one of its reasoning_efforts (${tierIds.join(", ")})`);
    }
    return {
      kind: "declared",
      tiers: rungs.tiers,
      defaultTierId: defaultTierId ?? rungs.firstId
    };
  }
  if (supported2 === void 0 && declaredDefault === void 0) {
    return void 0;
  }
  return {
    kind: "advertised",
    ...(defaultTierId === void 0 ? {} : {
      defaultTierId
    })
  };
}
function parseTomlModelTable(key, table, globalDefaultEffort, endpoint) {
  const scope = `model.${key}`;
  const vision = optionalBoolean(field(table, "vision"), `${scope}.vision`);
  const supportsBackendSearch = optionalBoolean(field(table, "supports_backend_search"), `${scope}.supports_backend_search`);
  const reasoning = parseTomlReasoning(table, scope, globalDefaultEffort);
  const capabilities = {
    ...(vision === void 0 ? {} : {
      vision
    }),
    ...(supportsBackendSearch === void 0 ? {} : {
      supportsBackendSearch
    })
  };
  return {
    id: key,
    providerModelId: optionalString(field(table, "model"), `${scope}.model`) ?? key,
    contextWindowTokens: optionalPositiveInteger(field(table, "context_window"), `${scope}.context_window`),
    longContextThresholdTokens: optionalPositiveInteger(field(table, "long_context_threshold_tokens"), `${scope}.long_context_threshold_tokens`),
    capabilities: Object.keys(capabilities).length === 0 ? void 0 : capabilities,
    reasoning,
    maxOutputTokens: optionalPositiveInteger(field(table, "max_completion_tokens"), `${scope}.max_completion_tokens`),
    cursorModelId: optionalString(field(table, "cursor_model"), `${scope}.cursor_model`),
    supportsAssistantPrefill: optionalBoolean(field(table, "supports_assistant_prefill"), `${scope}.supports_assistant_prefill`),
    cacheTtlMs: optionalPositiveInteger(field(table, "cache_ttl_ms"), `${scope}.cache_ttl_ms`),
    displayName: optionalString(field(table, "name"), `${scope}.name`),
    supportsPersistedReasoning: optionalBoolean(field(table, "supports_persisted_reasoning"), `${scope}.supports_persisted_reasoning`),
    endpoint
  };
}
function resolveTomlModelEndpoint(key, table, document2, env) {
  const scope = `model.${key}`;
  const own = parseGatewaySettings(table, scope);
  const providerName = optionalString(field(table, "model_provider"), `${scope}.model_provider`);
  let provider;
  if (providerName !== void 0) {
    provider = document2.providers.get(providerName);
    if (provider === void 0) {
      fail(`${scope}.model_provider names "${providerName}" but [model_providers.${providerName}] is not defined`);
    }
  }
  const baseUrl = inheritGatewayUrl(own, provider);
  if (baseUrl === void 0) {
    fail(`${scope}.base_url is required (on the model or its model_provider; api_base_url is also accepted)`);
  }
  const apiBackend = own.apiBackend ?? provider?.apiBackend;
  if (apiBackend === void 0) {
    fail(`${scope}.api_backend is required \u2014 Grok Build defaults to chat_completions, which private inference does not speak; set api_backend = "${RESPONSES_API_BACKEND}" on the model or its model_provider`);
  }
  if (apiBackend !== RESPONSES_API_BACKEND) {
    fail(`${scope}.api_backend = "${apiBackend}" is not supported \u2014 private inference speaks the OpenAI Responses API only; set api_backend = "${RESPONSES_API_BACKEND}"`);
  }
  const headers = mergeHeaders(document2.headers, provider?.headers, own.headers);
  const envKeys = own.envKeys ?? provider?.envKeys;
  let credential = {};
  for (const name17 of envKeys ?? []) {
    const apiKey = Object.hasOwn(env, name17) ? nonEmpty(env[name17]) : void 0;
    if (apiKey !== void 0) {
      credential = {
        apiKey
      };
      break;
    }
  }
  if (credential.apiKey === void 0) {
    const helper = resolveAuthHelper(own, provider, providerName, document2, scope);
    if (helper !== void 0) {
      credential = {
        apiKeyHelper: helper
      };
    } else if (envKeys !== void 0) {
      fail(`${scope}.env_key names ${envKeys.join(", ")} but none is set, and no auth_provider or [auth] auth_provider_command is configured`);
    }
  }
  return {
    baseUrl,
    ...credential,
    ...(headers === void 0 ? {} : {
      headers
    })
  };
}
function resolveAuthHelper(own, provider, providerName, document2, scope) {
  if (own.authProvider !== void 0) {
    return resolveNamedAuthProvider(own.authProvider, document2, scope);
  }
  if (provider?.authProvider !== void 0) {
    return resolveNamedAuthProvider(provider.authProvider, document2, `model_providers.${providerName ?? "unknown"}`);
  }
  if (provider?.inlineAuthHelper !== void 0) {
    return provider.inlineAuthHelper;
  }
  return document2.authProviderHelper;
}
function resolveNamedAuthProvider(name17, document2, scope) {
  const helper = document2.authProviders.get(name17);
  if (helper === void 0) {
    fail(`${scope}.auth_provider names "${name17}" but [auth_provider.${name17}] is not defined`);
  }
  return helper;
}
function parseNamedTables(raw, scope, parseEntry) {
  const entries = new Map();
  if (raw === void 0) {
    return entries;
  }
  for (const [name17, table] of tableEntries(raw, `${scope} must be a table of [${scope}.<name>] tables`)) {
    if (notATable(table)) {
      fail(`${scope}.${name17} must be a table`);
    }
    entries.set(name17, parseEntry(table, name17));
  }
  return entries;
}
function parseTomlProviders(raw) {
  return parseNamedTables(raw, "model_providers", (table, name17) => parseGatewaySettings(table, `model_providers.${name17}`));
}
function parseTomlAuthProviders(raw) {
  return parseNamedTables(raw, "auth_provider", (table, name17) => {
    const scope = `auth_provider.${name17}`;
    const helper = parseAuthHelperTable(table, scope);
    if (helper === void 0) {
      fail(`${scope}.command is required`);
    }
    return helper;
  });
}
function parseTomlAuthSection(raw) {
  if (raw === void 0) {
    return void 0;
  }
  if (notATable(raw)) {
    fail("auth must be a table");
  }
  const command = optionalString(field(raw, "auth_provider_command"), "auth.auth_provider_command");
  const tokenTtlSecs = optionalPositiveInteger(field(raw, "auth_token_ttl"), "auth.auth_token_ttl");
  if (command === void 0) {
    if (tokenTtlSecs !== void 0) {
      fail("auth.auth_token_ttl is set but auth.auth_provider_command is not");
    }
    return void 0;
  }
  return {
    command,
    ...(tokenTtlSecs === void 0 ? {} : {
      tokenTtlSecs
    })
  };
}
function parseConfigFileToml(content, path57, env) {
  let raw;
  try {
    raw = parse3(content);
  } catch (error3) {
    const reason = errorMessage(error3).split("\n", 1)[0];
    fail(`${path57} is not valid TOML: ${reason}`);
  }
  if (notATable(raw)) {
    fail(`${path57} must contain a TOML document`);
  }
  const rawModels = field(raw, "models");
  if (rawModels !== void 0 && notATable(rawModels)) {
    fail(`models must be a [models] table, not a list \u2014 ${GRAMMAR_HINT}`);
  }
  const tables = tableEntries(field(raw, "model"), `no [model.<key>] tables \u2014 ${GRAMMAR_HINT}`).map(([key, table]) => {
    if (notATable(table)) {
      fail(`model.${key} must be a table`);
    }
    return {
      key,
      table
    };
  });
  const keys = tables.map(({
    key
  }) => key);
  const declaredDefault = optionalString(field(rawModels, "default"), "models.default");
  if (declaredDefault !== void 0 && !keys.includes(declaredDefault)) {
    fail(`models.default = "${declaredDefault}" is not one of the [model.<key>] tables (${keys.join(", ")})`);
  }
  const defaultModelId = declaredDefault ?? (keys.length === 1 ? keys[0] : void 0);
  if (defaultModelId === void 0) {
    fail(`models.default is required when more than one model is defined \u2014 name one of: ${keys.join(", ")}`);
  }
  const globalDefaultEffort = optionalString(field(rawModels, "default_reasoning_effort"), "models.default_reasoning_effort");
  const document2 = {
    providers: parseTomlProviders(field(raw, "model_providers")),
    authProviders: parseTomlAuthProviders(field(raw, "auth_provider")),
    authProviderHelper: parseTomlAuthSection(field(raw, "auth")),
    headers: parseHeaders(field(rawModels, "extra_headers"), "models.extra_headers")
  };
  const models = tables.map(({
    key,
    table
  }) => parseTomlModelTable(key, table, key === defaultModelId ? globalDefaultEffort : void 0, resolveTomlModelEndpoint(key, table, document2, env)));
  return {
    models,
    defaultModelId
  };
}
function parseShorthand(env) {
  const baseUrl = nonEmpty(env.CURSOR_PRIVATE_INFERENCE_BASE_URL);
  if (baseUrl === void 0) {
    fail("CURSOR_PRIVATE_INFERENCE_BASE_URL is not set");
  }
  const modelId = nonEmpty(env.CURSOR_PRIVATE_INFERENCE_MODEL);
  if (modelId === void 0) {
    fail("CURSOR_PRIVATE_INFERENCE_MODEL is not set");
  }
  const shorthandHelper = nonEmpty(env.CURSOR_PRIVATE_INFERENCE_API_KEY_HELPER);
  const endpoint = {
    baseUrl,
    apiKey: nonEmpty(env.CURSOR_PRIVATE_INFERENCE_API_KEY),
    apiKeyHelper: shorthandHelper === void 0 ? void 0 : {
      command: shorthandHelper
    }
  };
  if (endpoint.apiKey !== void 0 && endpoint.apiKeyHelper !== void 0) {
    fail("both CURSOR_PRIVATE_INFERENCE_API_KEY and CURSOR_PRIVATE_INFERENCE_API_KEY_HELPER are set \u2014 ambiguous credential config; set exactly one");
  }
  const tokenLimitRaw = nonEmpty(env.CURSOR_PRIVATE_INFERENCE_TOKEN_LIMIT);
  const contextWindowTokens = tokenLimitRaw === void 0 ? void 0 : Number(tokenLimitRaw);
  if (contextWindowTokens !== void 0 && (!Number.isSafeInteger(contextWindowTokens) || contextWindowTokens <= 0)) {
    fail("CURSOR_PRIVATE_INFERENCE_TOKEN_LIMIT must be a positive integer");
  }
  if (nonEmpty(env.CURSOR_PRIVATE_INFERENCE_API_SHAPE) !== void 0) {
    fail("CURSOR_PRIVATE_INFERENCE_API_SHAPE is no longer supported \u2014 private inference speaks the OpenAI Responses API only");
  }
  return {
    models: [{
      id: modelId,
      providerModelId: modelId,
      contextWindowTokens,
      endpoint
    }],
    defaultModelId: modelId
  };
}
function parsePrivateInferenceCatalog(input) {
  const fileRequested = input.configFilePath !== void 0;
  const shorthandVarsSet = SHORTHAND_ENV_VARS.filter(name17 => nonEmpty(input.env[name17]) !== void 0);
  if (!fileRequested && shorthandVarsSet.length === 0) {
    return void 0;
  }
  if (fileRequested && shorthandVarsSet.length > 0) {
    fail(`both a config file (${input.configFilePath}) and shorthand env vars (${shorthandVarsSet.join(", ")}) are set \u2014 ambiguous config; use one source`);
  }
  if (!fileRequested) {
    return parseShorthand(input.env);
  }
  if (input.configFileContent === void 0) {
    fail(`could not read ${input.configFilePath}`);
  }
  const path57 = input.configFilePath;
  if (path57.toLowerCase().endsWith(".toml")) {
    return parseConfigFileToml(input.configFileContent, path57, input.env);
  }
  if (path57.toLowerCase().endsWith(".json")) {
    fail(`${path57}: JSON private-inference config is not supported \u2014 the config is a Grok Build config.toml; point CURSOR_PRIVATE_INFERENCE_CONFIG at a .toml file`);
  }
  fail(`${path57}: CURSOR_PRIVATE_INFERENCE_CONFIG must point at a .toml file`);
}
function resolveEffort(model, probe) {
  const reasoning = model.reasoning;
  switch (reasoning?.kind) {
    case "off":
      return void 0;
    case "declared":
      return {
        tiers: reasoning.tiers,
        default: reasoning.defaultTierId
      };
    case "advertised":
    case void 0:
      {
        const advertised = probe?.reasoningEffortValues ?? [];
        const first = advertised[0];
        if (first === void 0) {
          if (reasoning !== void 0) {
            fail(`model "${model.id}": reasoning is declared without [[model.${model.id}.reasoning_efforts]] rungs and the gateway's /models advertises no tiers`);
          }
          return void 0;
        }
        const defaultTierId = reasoning?.defaultTierId ?? first;
        if (!advertised.includes(defaultTierId)) {
          fail(`model "${model.id}": reasoning_effort "${defaultTierId}" is not one of the tiers the gateway advertises (${advertised.join(", ")})`);
        }
        return {
          tiers: advertised.map(value => ({
            id: value,
            value
          })),
          default: defaultTierId
        };
      }
  }
}
function resolveWebSearchTool(model, probe) {
  if (model.capabilities?.supportsBackendSearch === false) {
    return void 0;
  }
  return probe?.extendedCapabilities === true ? "web_search" : "web_search_preview";
}
function resolvePrivateInferenceModel(model, probe) {
  if (probe?.advertisedDialect === "chat_completions") {
    fail(`model "${model.id}": the gateway advertises chat_completions for this model \u2014 private inference is Responses-only; the gateway must serve the Responses API`);
  }
  const contextWindowTokens = model.contextWindowTokens ?? probe?.contextLength;
  if (contextWindowTokens === void 0) {
    fail(`model "${model.id}": context_window is not configured and the gateway's /models advertises no context_length \u2014 set context_window (CURSOR_PRIVATE_INFERENCE_TOKEN_LIMIT for the shorthand)`);
  }
  const longContextThresholdTokens = model.longContextThresholdTokens ?? probe?.longContextThresholdTokens;
  if (model.longContextThresholdTokens !== void 0 && model.longContextThresholdTokens > contextWindowTokens) {
    fail(`model "${model.id}": long_context_threshold_tokens (${model.longContextThresholdTokens}) exceeds context_window (${contextWindowTokens})`);
  }
  return {
    id: model.id,
    providerModelId: model.providerModelId,
    contextWindowTokens,
    longContextThresholdTokens,
    vision: model.capabilities?.vision ?? probe?.supportsVision ?? false,
    webSearchTool: resolveWebSearchTool(model, probe),
    effort: resolveEffort(model, probe),
    maxOutputTokens: model.maxOutputTokens ?? probe?.maxOutputTokens,
    cursorModelId: model.cursorModelId,
    supportsAssistantPrefill: model.supportsAssistantPrefill,
    cacheTtlMs: model.cacheTtlMs,
    displayName: model.displayName ?? model.id,
    supportsPersistedReasoning: model.supportsPersistedReasoning ?? true,
    endpoint: model.endpoint
  };
}
var PrivateInferenceConfigError, PRIVATE_INFERENCE_CREDENTIAL_ENV_NAMES, SHORTHAND_ENV_VARS, RESPONSES_API_BACKEND, REJECTED_GATEWAY_KEYS, HELPER_TIMEOUT_SECS_MIN, HELPER_TIMEOUT_SECS_MAX, GRAMMAR_HINT;
var init_private_inference_config = __esm({
  "../agent-host/dist/agentAdapter/local/private-inference-config.js"() {
    "use strict";

    init_dist10();
    init_error_message();
    init_unknown_value();
    PrivateInferenceConfigError = class extends Error {
      constructor() {
        super(...arguments);
        this.name = "PrivateInferenceConfigError";
      }
    };
    PRIVATE_INFERENCE_CREDENTIAL_ENV_NAMES = ["CURSOR_PRIVATE_INFERENCE_API_KEY", "CURSOR_PRIVATE_INFERENCE_API_KEY_HELPER"];
    SHORTHAND_ENV_VARS = ["CURSOR_PRIVATE_INFERENCE_BASE_URL", "CURSOR_PRIVATE_INFERENCE_MODEL", ...PRIVATE_INFERENCE_CREDENTIAL_ENV_NAMES, "CURSOR_PRIVATE_INFERENCE_TOKEN_LIMIT", "CURSOR_PRIVATE_INFERENCE_API_SHAPE"];
    RESPONSES_API_BACKEND = "responses";
    REJECTED_GATEWAY_KEYS = [{
      key: "api_key",
      reason: "secrets don't belong in the file; use env_key (an environment variable name) or [auth] auth_provider_command (an executable that prints the key)"
    }, {
      key: "query_params",
      reason: "not supported on the private path yet"
    }, {
      key: "env_http_headers",
      reason: "not supported on the private path yet"
    }];
    HELPER_TIMEOUT_SECS_MIN = 1;
    HELPER_TIMEOUT_SECS_MAX = 600;
    GRAMMAR_HINT = 'private inference reads a Grok Build config.toml: one [model.<key>] table per model and [models] default = "<key>"';
  }
});
function errnoCode(error3) {
  if (!(error3 instanceof Error) || !("code" in error3)) {
    return void 0;
  }
  return typeof error3.code === "string" ? error3.code : void 0;
}
function isErrnoCode(error3, code) {
  return errnoCode(error3) === code;
}
var init_errno = __esm({
  "../agent-host/dist/harness/errno.js"() {
    "use strict";
  }
});
function enablementFromMembershipTeams(teams, preferredTeamId, configFilePresent) {
  if (preferredTeamId !== void 0) {
    return enablementForPreferredTeam(teams, preferredTeamId, configFilePresent);
  }
  return enablementWhenEveryEligibleTeamIsEnabled(teams, configFilePresent);
}
function enablementForPreferredTeam(teams, preferredTeamId, configFilePresent) {
  const preferred = teams.find(team => team.id === preferredTeamId);
  if (preferred === void 0 || !isUsageEligibleTeam(preferred)) {
    return "disabled";
  }
  return teamEnablement(preferred, configFilePresent);
}
function enablementWhenEveryEligibleTeamIsEnabled(teams, configFilePresent) {
  const eligible = teams.filter(isUsageEligibleTeam);
  if (eligible.length === 0) {
    return "disabled";
  }
  if (eligible.some(team => team.privateInferenceEnablement === PrivateInferenceEnablement.DISABLED)) {
    return "disabled";
  }
  if (eligible.some(team => team.privateInferenceEnablement !== PrivateInferenceEnablement.ENABLED)) {
    return "unavailable";
  }
  return eligible.every(isModeSwitchAllowed) && !configFilePresent ? "switchable" : "enabled";
}