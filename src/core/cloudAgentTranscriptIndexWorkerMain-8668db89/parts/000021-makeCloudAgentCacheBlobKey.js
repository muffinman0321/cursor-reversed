function makeCloudAgentCacheBlobKey(n, e) {
  const t = Array.from(e, a => a.toString(16).padStart(2, "0")).join("");
  return `${n}:${t}`;
}
function openCloudAgentCacheDatabaseVersion(n) {
  return new Promise((e, t) => {
    const a = n === void 0 ? indexedDB.open(CLOUD_AGENT_CACHE_DB_NAME) : indexedDB.open(CLOUD_AGENT_CACHE_DB_NAME, n);
    a.onupgradeneeded = () => {
      const s = a.result;
      for (const r of Object.values(CLOUD_AGENT_CACHE_STORES)) s.objectStoreNames.contains(r) || s.createObjectStore(r);
    }, a.onsuccess = () => e(a.result), a.onerror = () => t(a.error);
  });
}
async function openCloudAgentCacheDatabase() {
  try {
    return await openCloudAgentCacheDatabaseVersion(CLOUD_AGENT_CACHE_DB_VERSION);
  } catch (n) {
    if (!(n instanceof DOMException && n.name === "VersionError")) throw n;
    return openCloudAgentCacheDatabaseVersion(void 0);
  }
}
function asStateBinary(n) {
  if (n instanceof Uint8Array) return n;
  if (n instanceof ArrayBuffer) return new Uint8Array(n);
}
function parseCloudAgentCacheState(n) {
  try {
    const e = typeof n == "string" ? JSON.parse(n) : n;
    if (typeof e != "object" || e === null) return;
    const {
        offsetKey: t,
        savedAt: a,
        stateJson: s
      } = e,
      r = asStateBinary(e.stateBinary);
    return typeof t != "string" || r === void 0 && typeof s != "string" || a !== void 0 && (typeof a != "number" || !Number.isFinite(a)) ? void 0 : {
      offsetKey: t,
      savedAt: a,
      stateJson: typeof s == "string" ? s : void 0,
      stateBinary: r
    };
  } catch {
    return;
  }
}
function inspectCloudAgentCacheState(n) {
  const e = parseCloudAgentCacheState(n);
  if (e !== void 0) return {
    offsetKey: e.offsetKey,
    savedAt: e.savedAt
  };
}
function decodeCloudAgentCacheState(n) {
  try {
    const e = parseCloudAgentCacheState(n);
    return e === void 0 ? void 0 : {
      state: e.stateBinary !== void 0 ? ConversationStateStructure.fromBinary(e.stateBinary) : ConversationStateStructure.fromJsonString(e.stateJson, {
        ignoreUnknownFields: !0
      }),
      offsetKey: e.offsetKey,
      savedAt: e.savedAt
    };
  } catch {
    return;
  }
}
function measureCloudAgentCacheStateBytes(n) {
  try {
    const e = parseCloudAgentCacheState(n);
    return e === void 0 ? void 0 : e.stateBinary !== void 0 ? e.stateBinary.byteLength : e.stateJson === void 0 ? void 0 : new TextEncoder().encode(e.stateJson).byteLength;
  } catch {
    return;
  }
}
function _getDefaults() {
  return {
    async: !1,
    breaks: !1,
    extensions: null,
    gfm: !0,
    hooks: null,
    pedantic: !1,
    renderer: null,
    silent: !1,
    tokenizer: null,
    walkTokens: null
  };
}
var _defaults = _getDefaults();
function changeDefaults(n) {
  _defaults = n;
}
var escapeTest = /[&<>"']/,
  escapeReplace = new RegExp(escapeTest.source, "g"),
  escapeTestNoEncode = /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,
  escapeReplaceNoEncode = new RegExp(escapeTestNoEncode.source, "g"),
  escapeReplacements = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  },
  getEscapeReplacement = n => escapeReplacements[n];
function escape$1(n, e) {
  if (e) {
    if (escapeTest.test(n)) return n.replace(escapeReplace, getEscapeReplacement);
  } else if (escapeTestNoEncode.test(n)) return n.replace(escapeReplaceNoEncode, getEscapeReplacement);
  return n;
}
var caret = /(^|[^\[])\^/g;
function edit(n, e) {
  let t = typeof n == "string" ? n : n.source;
  e = e || "";
  const a = {
    replace: (s, r) => {
      let o = typeof r == "string" ? r : r.source;
      return o = o.replace(caret, "$1"), t = t.replace(s, o), a;
    },
    getRegex: () => new RegExp(t, e)
  };
  return a;
}
function cleanUrl(n) {
  try {
    n = encodeURI(n).replace(/%25/g, "%");
  } catch {
    return null;
  }
  return n;
}
var noopTest = {
  exec: () => null
};
function splitCells(n, e) {
  const t = n.replace(/\|/g, (r, o, i) => {
      let l = !1,
        c = o;
      for (; --c >= 0 && i[c] === "\\";) l = !l;
      return l ? "|" : " |";
    }),
    a = t.split(/ \|/);
  let s = 0;
  if (a[0].trim() || a.shift(), a.length > 0 && !a[a.length - 1].trim() && a.pop(), e) if (a.length > e) a.splice(e);else for (; a.length < e;) a.push("");
  for (; s < a.length; s++) a[s] = a[s].trim().replace(/\\\|/g, "|");
  return a;
}
function rtrim2(n, e, t) {
  const a = n.length;
  if (a === 0) return "";
  let s = 0;
  for (; s < a;) {
    const r = n.charAt(a - s - 1);
    if (r === e && !t) s++;else if (r !== e && t) s++;else break;
  }
  return n.slice(0, a - s);
}
function findClosingBracket(n, e) {
  if (n.indexOf(e[1]) === -1) return -1;
  let t = 0;
  for (let a = 0; a < n.length; a++) if (n[a] === "\\") a++;else if (n[a] === e[0]) t++;else if (n[a] === e[1] && (t--, t < 0)) return a;
  return -1;
}
function outputLink(n, e, t, a) {
  const s = e.href,
    r = e.title ? escape$1(e.title) : null,
    o = n[1].replace(/\\([\[\]])/g, "$1");
  if (n[0].charAt(0) !== "!") {
    a.state.inLink = !0;
    const i = {
      type: "link",
      raw: t,
      href: s,
      title: r,
      text: o,
      tokens: a.inlineTokens(o)
    };
    return a.state.inLink = !1, i;
  }
  return {
    type: "image",
    raw: t,
    href: s,
    title: r,
    text: escape$1(o)
  };
}
function indentCodeCompensation(n, e) {
  const t = n.match(/^(\s+)(?:```)/);
  if (t === null) return e;
  const a = t[1];
  return e.split(`
`).map(s => {
    const r = s.match(/^\s+/);
    if (r === null) return s;
    const [o] = r;
    return o.length >= a.length ? s.slice(a.length) : s;
  }).join(`
`);
}