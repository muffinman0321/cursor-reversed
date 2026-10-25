function x(e, t) {
  return Qe.parse(e, t);
}
x.options = x.setOptions = function (e) {
  return Qe.setOptions(e), x.defaults = Qe.defaults, Bc(x.defaults), x;
}, x.getDefaults = Di, x.defaults = ze, x.use = function (...e) {
  return Qe.use(...e), x.defaults = Qe.defaults, Bc(x.defaults), x;
}, x.walkTokens = function (e, t) {
  return Qe.walkTokens(e, t);
}, x.parseInline = Qe.parseInline, x.Parser = je, x.parser = je.parse, x.Renderer = cn, x.TextRenderer = Ci, x.Lexer = Xe, x.lexer = Xe.lex, x.Tokenizer = Hs, x.Hooks = Xs, x.parse = x;
var R8 = x.options,
  A8 = x.setOptions,
  w8 = x.use,
  b8 = x.walkTokens,
  I8 = x.parseInline,
  A7 = x,
  N8 = je.parse,
  D8 = Xe.lex,
  w7 = new Map([["&quot;", '"'], ["&nbsp;", " "], ["&amp;", "&"], ["&#39;", "'"], ["&lt;", "<"], ["&gt;", ">"]]);
function js(e) {
  const t = new cn();
  return t.code = ({
    text: n
  }) => kr(n), t.blockquote = ({
    text: n
  }) => n + `
`, t.html = e ? ({
    text: n
  }) => n : n => "", t.heading = function ({
    tokens: n
  }) {
    return this.parser.parseInline(n) + `
`;
  }, t.hr = () => "", t.list = function ({
    items: n
  }) {
    return n.map(a => this.listitem(a)).join(`
`) + `
`;
  }, t.listitem = ({
    text: n
  }) => n + `
`, t.paragraph = function ({
    tokens: n
  }) {
    return this.parser.parseInline(n) + `
`;
  }, t.table = function ({
    header: n,
    rows: a
  }) {
    return n.map(s => this.tablecell(s)).join(" ") + `
` + a.map(s => s.map(r => this.tablecell(r)).join(" ")).join(`
`) + `
`;
  }, t.tablerow = ({
    text: n
  }) => n, t.tablecell = function ({
    tokens: n
  }) {
    return this.parser.parseInline(n);
  }, t.strong = ({
    text: n
  }) => n, t.em = ({
    text: n
  }) => n, t.codespan = ({
    text: n
  }) => kr(n), t.br = n => `
`, t.del = ({
    text: n
  }) => n, t.image = n => "", t.text = ({
    text: n
  }) => n, t.link = ({
    text: n
  }) => n, t;
}
function e1(e) {
  return e.code = ({
    text: t
  }) => `
\`\`\`
${kr(t)}
\`\`\`
`, e;
}
var b7 = new Ce(() => js(!1)),
  I7 = new Ce(() => e1(js(!1))),
  N7 = new Ce(() => js(!0)),
  D7 = new Ce(() => e1(js(!0)));
function O7(e, t) {
  return t ? e ? D7.value : N7.value : e ? I7.value : b7.value;
}
function M7(e, t, n) {
  let a = e.value ?? "";
  return a.length > 1e5 && (a = `${a.substr(0, 1e5)}\u2026`), A7(a, {
    async: !1,
    renderer: O7(t, n)
  }).toString().replace(/&(#\d+|[a-zA-Z]+);/g, r => w7.get(r) ?? r).trim();
}
function L7(e, t) {
  return M7(e, t ?? !1, !0);
}
var U7 = class no {
  static wrap(t) {
    return t === void 0 ? no.Val : t;
  }
  static unwrap(t) {
    return t === no.Val ? void 0 : t;
  }
};
U7.Val = Symbol("undefined_placeholder");
var O8 = Ut("contextService"),
  t1 = "code-workspace",
  M8 = `.${t1}`,
  L8 = [{
    name: J(2692, null),
    extensions: [t1]
  }];
function x7(e) {
  return e.createdFromBackgroundAgent !== void 0 && e.createdFromBackgroundAgent.shouldStreamMessages !== !1;
}
var un = 2e6,
  n1 = 25,
  a1 = 512e3,
  P7 = 100,
  s1 = 2e3,
  r1 = 240,
  Fi = 4,
  C7 = 20,
  F7 = /[\p{L}\p{N}_-]+/gu,
  Bi = 12,
  B7 = 64,
  Gi = 2,
  G7 = 4096;
function B(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function i1(e) {
  if (typeof e == "string") return e;
  if (Buffer.isBuffer(e)) return e.toString("utf8");
}
function o1(e, t) {
  const n = i1(e);
  if (!(n === void 0 || Buffer.byteLength(n, "utf8") > t)) try {
    return JSON.parse(n);
  } catch {
    return;
  }
}
function l1(e, t) {
  const n = o1(e, un);
  if (!B(n) || typeof n._v != "number" || n._v < 2 || typeof n.composerId != "string" || !Array.isArray(n.fullConversationHeadersOnly) || n.isDraft === !0 || n.isEphemeral === !0) return;
  const a = n.createdFromBackgroundAgent;
  if (a !== void 0 && (!B(a) || typeof a.bcId != "string" || a.shouldStreamMessages !== void 0 && typeof a.shouldStreamMessages != "boolean" || x7({
    createdFromBackgroundAgent: {
      bcId: a.bcId,
      shouldStreamMessages: a.shouldStreamMessages
    }
  }))) return;
  const s = typeof n.lastUpdatedAt == "number" ? n.lastUpdatedAt : typeof n.createdAt == "number" ? n.createdAt : 0,
    r = B(n.subagentInfo) && typeof n.subagentInfo.parentComposerId == "string" ? n.subagentInfo.parentComposerId.trim() : void 0,
    o = {
      conversationId: n.composerId,
      title: typeof n.name == "string" ? n.name : "",
      recency: s,
      isArchived: typeof t == "number" ? t === 1 : n.isArchived === !0,
      isProjectCoordinator: n.isProject === !0 && !r,
      branches: W7(n)
    };
  return og(n) ? {
    ...o,
    headerLog: n.headerLog
  } : u1({
    ...o,
    messageIds: c1(n.fullConversationHeadersOnly)
  });
}
function q7(e, t) {
  const {
    headerLog: n,
    ...a
  } = e;
  return u1({
    ...a,
    messageIds: c1(t)
  });
}
function c1(e) {
  const t = [];
  for (const n of e.slice(-s1)) B(n) && (n.type === 1 || n.type === 2) && typeof n.bubbleId == "string" && t.push(n.bubbleId);
  return t;
}
function u1(e) {
  return {
    ...e,
    rootFingerprint: $7(e)
  };
}
function W7(e) {
  const t = Array.isArray(e.trackedGitRepos) ? e.trackedGitRepos.map(a => B(a) && Array.isArray(a.branches) ? a.branches[0] : void 0) : [e.activeBranch],
    n = new Set(t.map(a => B(a) && typeof a.branchName == "string" ? Jm(a.branchName) : "").filter(a => a.length > 0));
  return d1([...n].join(Ml), G7);
}
function $7(e) {
  return mg("sha256").update(JSON.stringify([e.conversationId, e.title, e.recency, e.isArchived, e.messageIds, e.branches, ...(e.isProjectCoordinator ? ["project-coordinator-v1"] : [])])).digest("hex");
}
function J7(e) {
  if (!(!B(e) || e.status !== "completed" || typeof e.toolCallBinary != "string")) try {
    const t = Ni.fromBinary(Yu(e.toolCallBinary).buffer).tool;
    return t.case !== "sendMessageToolCall" || t.value.result !== void 0 && t.value.result.result.case !== "success" || t.value.args?.message.case !== "text" ? void 0 : t.value.args.message.value.content.trim();
  } catch {
    return;
  }
}
function V7(e, t = !1) {
  const n = o1(e, a1);
  if (!B(n) || n.type !== 1 && n.type !== 2 || n.skipRendering === !0 || n.isDisplayOnly === !0) return;
  const a = t && n.type === 2 ? J7(n.toolFormerData) : n.text;
  if (typeof a != "string") return;
  const s = L7({
    value: a
  });
  return s.length > 0 ? s : void 0;
}
function d1(e, t) {
  const n = Buffer.from(e, "utf8");
  if (n.byteLength <= t) return e;
  let a = n.subarray(0, t).toString("utf8");
  for (; Buffer.byteLength(a, "utf8") > t;) a = a.slice(0, -1);
  return a;
}
function m1(e) {
  return (e.normalize("NFKC").match(F7)?.slice(0, Bi).map(n => n.slice(0, B7)).filter(n => n.length > 0) ?? []).map(n => ({
    text: n,
    lowercaseText: n.toLowerCase()
  }));
}
function H7(e) {
  const t = [];
  let n = 0;
  for (const [r, o] of e.normalize("NFKC").split('"').entries()) {
    const l = m1(o).slice(0, Bi - n);
    if (l.length !== 0 && (t.push({
      quoted: r % 2 === 1,
      terms: l
    }), n += l.length, n >= Bi)) break;
  }
  const a = t.some(r => r.quoted || r.terms.some(o => o.text.length >= Gi)),
    s = t.flatMap(r => r.quoted ? [`"${r.terms.map(o => o.text.replaceAll('"', '""')).join(" ")}"`] : r.terms.filter(o => !a || o.text.length >= Gi).map(o => `"${o.text.replaceAll('"', '""')}"*`));
  return s.length > 0 ? s.join(" AND ") : void 0;
}
function Y7(e) {
  if (e.length !== 0 && !e.some(t => t.text.length >= Gi)) return e;
}
function K7(e, t) {
  const n = e.toLowerCase(),
    a = [];
  for (const o of t) {
    const l = n.indexOf(o.lowercaseText);
    if (l < 0) continue;
    const c = l + o.text.length;
    a.some(u => l < u.end && u.start < c) || a.push({
      start: l,
      end: c
    });
  }
  a.sort((o, l) => o.start - l.start);
  let s = "",
    r = 0;
  for (const o of a) s += `${e.slice(r, o.start)}${e.slice(o.start, o.end)}`, r = o.end;
  return s + e.slice(r);
}
function z7(e) {
  return e.replace(/[\\%_]/g, t => `\\${t}`);
}
function X7(e) {
  if (!(e.length < 2)) return `"${e.map(t => t.text.replaceAll('"', '""')).join(" ")}"`;
}
function qi(e) {
  const t = [];
  let n = "",
    a;
  for (let s = 0; s < e.length; s++) {
    const r = e[s];
    if (r === "") {
      a ??= n.length;
      continue;
    }
    if (r === "") {
      a !== void 0 && n.length > a && t.length < Fi && t.push({
        start: a,
        end: n.length
      }), a = void 0;
      continue;
    }
    n += r;
  }
  return a !== void 0 && n.length > a && t.length < Fi && t.push({
    start: a,
    end: n.length
  }), {
    text: n,
    highlights: t
  };
}
function Wi(e, t, n) {
  if (n.length === 0) return t;
  const a = e.toLowerCase(),
    s = [];
  for (const r of t) {
    const o = s.length;
    for (let l = r.start; l < r.end;) {
      const c = n.find(d => l + d.lowercaseText.length <= r.end && a.startsWith(d.lowercaseText, l));
      if (c === void 0) {
        l++;
        continue;
      }
      const u = l + c.lowercaseText.length;
      s.push({
        start: l,
        end: u
      }), l = u;
    }
    s.length === o && s.push(r);
  }
  return s.slice(0, Fi);
}
function j7(e, t) {
  const {
      text: n,
      highlights: a
    } = qi(e.replace(/\s+/g, " ").trim()),
    s = Z7(n, Wi(n, a, t));
  if (s.text.length <= r1) return s;
  const r = s.text.slice(0, r1 - 1).trimEnd();
  return {
    text: `${r}\u2026`,
    highlights: s.highlights.filter(o => o.start < r.length).map(o => ({
      start: o.start,
      end: Math.min(o.end, r.length)
    }))
  };
}
function Q7(e, t) {
  for (const n of e.split(Ml)) {
    const {
      text: a,
      highlights: s
    } = qi(n);
    if (s.length !== 0) return {
      text: a,
      highlights: Wi(a, s, t)
    };
  }
}
function Z7(e, t) {
  const n = t[0];
  if (n === void 0) return {
    text: e,
    highlights: t
  };
  const a = n.start - C7;
  if (a <= 0) return {
    text: e,
    highlights: t
  };
  const s = e.lastIndexOf(" ", a) + 1;
  return s <= 0 ? {
    text: e,
    highlights: t
  } : {
    text: e.slice(s),
    highlights: t.filter(r => r.end > s).map(r => ({
      start: Math.max(0, r.start - s),
      end: r.end - s
    }))
  };
}
function dn(e) {
  return e instanceof Error && (e.message.includes("SQLITE_CORRUPT") || e.message.includes("SQLITE_NOTADB"));
}
function ev(e) {
  return B(e) && typeof e.conversationId == "string" && typeof e.title == "string" && typeof e.highlightedTitle == "string" && typeof e.bodySnippet == "string" && typeof e.highlightedBranches == "string" && typeof e.recency == "number" && (e.source === "local" || e.source === "cloud-cache");
}
var g1 = 25,
  tv = class {
    constructor(e) {
      this.host = e, this.operations = new nm();
    }
    replaceMetadata(e) {
      return this.operations.queue(() => this.replaceMetadataInBatches(e));
    }
    async getBodyStatus(e) {
      return this.operations.queue(() => this.host.enqueueIndexOperation(async t => {
        const n = [];
        for (const a of e.candidates) {
          if (a.kind === "unavailable") continue;
          const s = await this.host.get(t, `SELECT cache_fingerprint
						 FROM conversations
						 WHERE source = 'cloud-cache' AND scope = ? AND id = ?`, [e.scope, a.conversationId]);
          (!B(s) || s.cache_fingerprint !== a.fingerprint) && n.push(a.conversationId);
        }
        return {
          staleConversationIds: n
        };
      }));
    }
    async upsertBodies(e) {
      await this.operations.queue(() => this.host.enqueueIndexOperation(t => this.host.runInTransaction(t, async () => {
        for (const n of e.conversations) await this.host.run(t, `UPDATE conversations
							 SET cache_fingerprint = ?
							 WHERE source = 'cloud-cache' AND scope = ? AND id = ?`, [n.fingerprint, e.scope, n.conversationId]), await this.replaceBody(t, e.scope, n.conversationId, n.body);
      })));
    }
    async clear(e) {
      await this.operations.queue(() => this.host.enqueueIndexOperation(t => this.host.runInTransaction(t, async () => {
        const n = e.scope === void 0 ? "" : " AND scope = ?",
          a = e.scope === void 0 ? [] : [e.scope];
        await this.host.run(t, `DELETE FROM conversation_fts
						 WHERE rowid IN (
							SELECT fts_rowid FROM conversations
							WHERE source = 'cloud-cache'${n}
						 )`, a), await this.host.run(t, `DELETE FROM conversations
						 WHERE source = 'cloud-cache'${n}`, a);
      })));
    }
    async replaceMetadataInBatches(e) {
      try {
        await this.host.enqueueIndexOperation(t => this.host.runInTransaction(t, async () => {
          await this.host.run(t, `CREATE TEMP TABLE IF NOT EXISTS cloud_cache_metadata_snapshot_ids (
							id TEXT PRIMARY KEY
						 ) WITHOUT ROWID`), await this.host.run(t, "DELETE FROM cloud_cache_metadata_snapshot_ids");
        }));
        for (let t = 0; t < e.conversations.length; t += g1) {
          const n = e.conversations.slice(t, t + g1);
          await this.host.waitForForegroundSearches(), await this.host.enqueueIndexOperation(a => this.host.runInTransaction(a, async () => {
            for (const s of n) {
              await this.host.run(a, `INSERT OR IGNORE INTO cloud_cache_metadata_snapshot_ids (id)
								 VALUES (?)`, [s.conversationId]);
              const r = await this.host.get(a, `SELECT
									conversations.title AS title,
									conversations.branches,
									conversation_fts.body AS body
								 FROM conversations
								 LEFT JOIN conversation_fts
									ON conversation_fts.rowid = conversations.fts_rowid
								 WHERE conversations.source = 'cloud-cache'
								   AND conversations.scope = ?
								   AND conversations.id = ?`, [e.scope, s.conversationId]),
                o = B(r) && typeof r.body == "string" ? r.body : "",
                l = B(r) && typeof r.body == "string" && r.title === s.title && r.branches === s.branches;
              await this.host.run(a, `INSERT INTO conversations (
									source,
									scope,
									id,
									title,
									branches,
									updated_at,
									is_archived,
									root_fingerprint,
									cache_fingerprint
								 )
								 VALUES ('cloud-cache', ?, ?, ?, ?, ?, ?, NULL, NULL)
								 ON CONFLICT(source, scope, id) DO UPDATE SET
									title = excluded.title,
									branches = excluded.branches,
									updated_at = excluded.updated_at,
									is_archived = excluded.is_archived`, [e.scope, s.conversationId, s.title, s.branches, s.recency, s.isArchived ? 1 : 0]), l || (await this.replaceBody(a, e.scope, s.conversationId, o));
            }
          })), await ct(0);
        }
        await this.host.waitForForegroundSearches(), await this.host.enqueueIndexOperation(t => this.host.runInTransaction(t, async () => {
          await this.host.run(t, `DELETE FROM conversation_fts
						 WHERE rowid IN (
							SELECT fts_rowid FROM conversations
							WHERE source = 'cloud-cache'
							  AND scope = ?
							  AND NOT EXISTS (
								SELECT 1 FROM cloud_cache_metadata_snapshot_ids
								WHERE cloud_cache_metadata_snapshot_ids.id = conversations.id
							  )
						 )`, [e.scope]), await this.host.run(t, `DELETE FROM conversations
						 WHERE source = 'cloud-cache'
						   AND scope = ?
						   AND NOT EXISTS (
							SELECT 1 FROM cloud_cache_metadata_snapshot_ids
							WHERE cloud_cache_metadata_snapshot_ids.id = conversations.id
						   )`, [e.scope]), await this.host.pruneToRecencyCap(t);
        }));
      } catch (t) {
        throw await this.dropMetadataSnapshotIdsTable().catch(() => {}), t;
      }
      await this.dropMetadataSnapshotIdsTable();
    }
    async dropMetadataSnapshotIdsTable() {
      await this.host.enqueueIndexOperation(e => this.host.run(e, "DROP TABLE IF EXISTS cloud_cache_metadata_snapshot_ids"));
    }
    async replaceBody(e, t, n, a) {
      await this.host.run(e, `DELETE FROM conversation_fts WHERE rowid = (
				SELECT fts_rowid FROM conversations
				WHERE source = 'cloud-cache' AND scope = ? AND id = ?
			)`, [t, n]), await this.host.run(e, `INSERT INTO conversation_fts (rowid, title, body, branches)
			 SELECT fts_rowid, title, ?, branches FROM conversations
			 WHERE source = 'cloud-cache' AND scope = ? AND id = ?`, [a, t, n]);
    }
  },
  h1 = 10,
  mn = 25,
  Qs = dt,
  $i = 10,
  nv = 2e3,
  gn = 1e3,
  av = 3e3,
  sv = 1e3,
  rv = 3,
  iv = 20,
  Ji = 131072,
  p1 = 500,
  f1 = 1e3,
  ov = 100,
  lv = 32,
  cv = .05,
  uv = .02,
  dv = 720 * 60 * 60 * 1e3,
  T1 = [Xm, jm].map(e => `'${e.replaceAll("'", "''")}'`).join(", "),
  Vi = `(
	COALESCE(headers.isSubagent, 0) = 0
	OR headers.subagentTypeName IN (${T1})
	-- NULL: written before the column existed and never backfilled, so read the
	-- header JSON. CASE is the only lazily evaluated construct and json_extract
	-- raises on malformed text.
	OR (headers.subagentTypeName IS NULL
		AND CASE WHEN json_valid(headers.value)
			THEN json_extract(headers.value, '$.subagentInfo.subagentTypeName') IN (${T1})
		END)
)`;
function hn(e, t) {
  return B(e) && typeof e[t] == "number" ? e[t] : 0;
}