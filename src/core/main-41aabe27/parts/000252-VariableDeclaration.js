var Cye,
  Iye,
  Clt = g({
    "git-operations-node.ts"() {
      "use strict";

      p(), flt(), Cye = plt, Iye = class eFe {
        constructor(t = {}) {
          this.dependencies = t, this.activeGitProcesses = 0, this.gitProcessWaiters = [];
        }
        static {
          this.MAX_CONCURRENT_GIT_PROCESSES = 8;
        }
        acquireGitProcessSlot() {
          if (this.activeGitProcesses < eFe.MAX_CONCURRENT_GIT_PROCESSES) {
            this.activeGitProcesses++;
            return;
          }
          return new Promise(t => {
            this.gitProcessWaiters.push(t);
          });
        }
        releaseGitProcessSlot() {
          const t = this.gitProcessWaiters.shift();
          t ? t() : this.activeGitProcesses--;
        }
        resolveGitPath(t) {
          if (this.resolvedGitPath !== void 0 && aL(this.resolvedGitPath, t)) return this.resolvedGitPath;
          const n = (this.dependencies.resolveGitPath ?? Elt)(t);
          if (!aL(n, t)) throw new Error(`Refusing untrusted Git executable: ${n}`);
          const r = DE(n);
          if (r === null) throw new Error(`Unable to resolve Git executable: ${n}`);
          return this.resolvedGitPath = r, this.resolvedGitPath;
        }
        async executeGitCommand(t, n, r = {}) {
          const s = r.trimStdout ?? !0,
            i = this.acquireGitProcessSlot();
          i && (await i);
          try {
            const a = this.resolveGitPath(t),
              {
                stdout: o
              } = await (this.dependencies.execFileAsync ?? Cye)(a, n, {
                cwd: t,
                maxBuffer: 10 * 1024 * 1024
              });
            return s ? o.trim() : o;
          } catch (a) {
            const o = a;
            if (o.stdout) return s ? o.stdout.trim() : o.stdout;
            const l = `git ${n.map(d => JSON.stringify(d)).join(" ")}`;
            throw new Error(`Git command failed: ${l}
${o.stderr || String(a)}`);
          } finally {
            this.releaseGitProcessSlot();
          }
        }
        async getGitRoot(t) {
          try {
            return (await this.executeGitCommand(t, ["rev-parse", "--show-toplevel"])).trim() || void 0;
          } catch {
            return;
          }
        }
        async getRemotes(t) {
          try {
            return (await this.executeGitCommand(t, ["remote"])).split(`
`).map(r => r.trim()).filter(r => r.length > 0);
          } catch {
            return [];
          }
        }
        async getGitUser(t) {
          try {
            return (await this.executeGitCommand(t, ["config", "user.email"])).trim() || void 0;
          } catch {
            return;
          }
        }
        async getCommitsByAuthor(t, n) {
          const {
            author: r,
            limit: s,
            sinceMs: i,
            allRefs: a = !0
          } = n;
          try {
            const o = ["log"];
            return a && o.push("--all"), i !== void 0 && o.push(`--since=${new Date(i).toISOString()}`), o.push(`--author=${r}`, "--format=%H", "-n", String(s)), (await this.executeGitCommand(t, o)).split(`
`).map(d => d.trim()).filter(d => d.length > 0);
          } catch {
            return [];
          }
        }
        async getRecentCommits(t, n, r) {
          try {
            const s = ["log", "-z", "--format=%H%x00%s", "-n", String(n)];
            r && s.push(`--author=${r}`);
            const i = await this.executeGitCommand(t, s, {
              trimStdout: !1
            });
            return blt(i);
          } catch {
            return [];
          }
        }
        async getCurrentBranch(t) {
          try {
            const r = (await this.executeGitCommand(t, ["rev-parse", "--abbrev-ref", "HEAD"])).trim();
            return r && r !== "HEAD" ? r : void 0;
          } catch {
            return;
          }
        }
        async getDefaultBranch(t) {
          try {
            return (await this.executeGitCommand(t, ["symbolic-ref", "refs/remotes/origin/HEAD", "--short"])).trim().replace(/^origin\//, "") || void 0;
          } catch {
            try {
              return await this.executeGitCommand(t, ["rev-parse", "--verify", "refs/heads/main"]), "main";
            } catch {
              try {
                return await this.executeGitCommand(t, ["rev-parse", "--verify", "refs/heads/master"]), "master";
              } catch {
                return;
              }
            }
          }
        }
        async getUpstreamUrl(t) {
          const n = ["origin", "gerrit", "review", "upstream"];
          for (const r of n) try {
            const i = (await this.executeGitCommand(t, ["remote", "get-url", r])).trim();
            if (i) return i;
          } catch {}
          try {
            const r = await this.getRemotes(t);
            if (r.length > 0) {
              const i = r.filter(o => !n.includes(o))[0] || r[0];
              return (await this.executeGitCommand(t, ["remote", "get-url", i])).trim() || void 0;
            }
          } catch {}
        }
        async getSubmodules(t) {
          try {
            const n = await Slt(NE(t, ".gitmodules"), "utf-8"),
              r = Rlt(n);
            return r.length === 0 ? void 0 : r;
          } catch {
            return;
          }
        }
        async commitExists(t, n) {
          try {
            return await this.executeGitCommand(t, ["cat-file", "-e", `${n}^{commit}`]), !0;
          } catch {
            return !1;
          }
        }
        async hashObject(t, n) {
          const r = this.resolveGitPath(n),
            s = this.acquireGitProcessSlot();
          s && (await s);
          try {
            return await this.spawnHashObject(r, t, n);
          } finally {
            this.releaseGitProcessSlot();
          }
        }
        spawnHashObject(t, n, r) {
          return new Promise((s, i) => {
            const a = (this.dependencies.spawn ?? hlt)(t, ["-c", "gc.auto=0", "hash-object", "-w", "--stdin"], {
              cwd: r,
              shell: !1
            });
            let o = "",
              l = "";
            a.stdout.on("data", d => {
              o += d.toString();
            }), a.stderr.on("data", d => {
              l += d.toString();
            }), a.on("error", d => {
              i(new Error(`Git hash-object failed: ${d.message}`));
            }), a.on("close", d => {
              d === 0 ? s(o.trim()) : i(new Error(`Git hash-object failed (exit code ${d}): ${l}`));
            }), a.stdin.write(n), a.stdin.end();
          });
        }
        async catBlob(t, n) {
          return this.executeGitCommand(n, ["cat-file", "blob", t], {
            trimStdout: !1
          });
        }
      };
    }
  }),
  Ilt = g({
    "node.ts"() {
      "use strict";

      p(), Clt();
    }
  });
async function Alt(e, t, n = {}) {
  const {
      limit: r = 500,
      sinceMs: s
    } = n,
    i = await e.getGitUser(t);
  if (!i) return;
  const a = await e.getCommitsByAuthor(t, {
    author: i,
    limit: r,
    sinceMs: s,
    allRefs: !0
  });
  return {
    user: i,
    commits: a
  };
}
var Mlt = g({
  "get-user-commits.ts"() {
    "use strict";

    p();
  }
});
import { realpath as Plt } from "node:fs/promises";
import { basename as Nlt, dirname as Aye, join as Dlt, relative as Olt } from "node:path";
function Mye(e, t) {
  const n = Olt(e, t);
  if (n && !n.startsWith("..")) return n.replace(/\\/g, "/");
}
async function Llt(e) {
  try {
    return Dlt(await Plt(Aye(e)), Nlt(e));
  } catch {
    return;
  }
}
async function Ult(e, t, n) {
  const r = t.replace(/\\/g, "/"),
    s = n?.replace(/\\/g, "/") ?? r;
  try {
    const i = await e.getGitRoot(Aye(t));
    if (i) {
      const a = Mye(i, t);
      if (a) return a;
      const o = await Llt(t),
        l = o ? Mye(i, o) : void 0;
      if (l) return l;
    }
  } catch {}
  return s;
}
var xlt = g({
    "git-relative-path.ts"() {
      "use strict";

      p();
    }
  }),
  Flt,
  Wlt = g({
    "poll-commit-merge.ts"() {
      "use strict";

      p(), Flt = 600 * 1e3;
    }
  });
function Pye(e) {
  const t = e.lastIndexOf("."),
    n = Math.max(e.lastIndexOf("/"), e.lastIndexOf("\\"));
  return t === -1 || t < n ? "" : e.slice(t + 1);
}
function Blt(e) {
  try {
    let t = e;
    return e.includes("@") && !e.startsWith("http") && (e.startsWith("ssh://") || (t = e.replace(/^([^@]+)@([^:]+):(.*)/, "ssh://$1@$2/$3"))), new URL(t);
  } catch {
    return null;
  }
}
function Glt(e) {
  if (!e) return;
  const t = e.replace("https///", "https://").replace("http///", "http://");
  if (t.startsWith("gitlab-remote://")) try {
    const d = new URL(t).searchParams.get("project");
    if (d) return d.includes("/") ? d : void 0;
  } catch {}
  const n = Blt(t);
  if (!n) return;
  const r = n.hostname.toLowerCase(),
    s = n.pathname.split("/").filter(l => l.length > 0);
  if (s.length > 0 && s[s.length - 1].endsWith(".git") && (s[s.length - 1] = s[s.length - 1].slice(0, -4)), r === "dev.azure.com" || r === "ssh.dev.azure.com" || r.endsWith(".visualstudio.com")) {
    const l = [...s];
    r === "ssh.dev.azure.com" && l.length > 0 && l[0].toLowerCase() === "v3" && l.shift();
    const d = l.filter(u => u.toLowerCase() !== "_git");
    return d.length >= 1 ? d.join("/") : void 0;
  }
  if (r.includes("github") || r.endsWith(".ghe.com")) return s.length >= 2 ? s.slice(0, 2).join("/") : void 0;
  if (r.includes("gitlab")) return s.length >= 1 ? s.join("/") : void 0;
  if (r.includes("bitbucket") || r.includes("stash")) return s.length >= 3 && s[0].toLowerCase() === "scm" ? s.slice(1, 3).join("/") : s.length >= 2 ? s.slice(0, 2).join("/") : void 0;
  const a = r.includes("gerrit"),
    o = s.length > 0 && s[0].toLowerCase() === "gerrit";
  if (a || o) {
    const l = [...s];
    return o && l.shift(), l.length > 0 && l[0].toLowerCase() === "a" && l.shift(), l.length >= 1 ? l.join("/") : void 0;
  }
  if (s.length >= 2) return s.slice(0, 2).join("/");
}
var jf = g({
  "git-repo-utils.ts"() {
    "use strict";

    p();
  }
});
import { access as Vlt, readdir as $lt } from "node:fs/promises";
import { join as oL, normalize as Nye } from "node:path";
async function jlt(e, t) {
  const n = new Set(),
    r = [],
    s = o => {
      n.has(o) || (n.add(o), r.push(o));
    };
  async function i(o) {
    try {
      return await Vlt(oL(o, ".git")), !0;
    } catch {
      return !1;
    }
  }
  async function a(o, l) {
    const d = await e.getGitRoot(o);
    if (!d) return !1;
    if (s(Nye(d)), !l) return !0;
    const u = await e.getSubmodules(d);
    if (!u) return !0;
    for (const m of u) s(Nye(oL(d, m.relativePath)));
    return !0;
  }
  for (const o of t) try {
    if (!(await a(o, !0))) {
      const u = (await $lt(o, {
        withFileTypes: !0
      })).filter(m => m.isDirectory() || m.isSymbolicLink()).map(m => m.name).sort((m, f) => m.localeCompare(f));
      for (const m of u) {
        const f = oL(o, m);
        (await i(f)) && (await a(f, !1).catch(() => {}));
      }
    }
  } catch {}
  return r;
}
async function Hlt(e, t) {
  let n, r, s;
  try {
    [n, s] = await Promise.all([e.getCurrentBranch(t).catch(() => {}), e.getDefaultBranch(t).catch(() => {})]);
    const a = await e.getUpstreamUrl(t);
    r = Glt(a);
  } catch {}
  return {
    branchName: n,
    repoName: r,
    primaryBranch: s,
    isPrimaryBranch: typeof n == "string" && typeof s == "string" && n && s ? n === s : void 0
  };
}
var qlt = g({
    "repo-utils.ts"() {
      "use strict";

      p(), jf();
    }
  }),
  kl = g({
    "types.ts"() {
      "use strict";

      p();
    }
  }),
  cL,
  Klt = g({
    "lru-cache.ts"() {
      "use strict";

      p(), cL = class {
        constructor(e) {
          if (this.nodes = new Map(), e <= 0) throw new Error("LRU cache maxSize must be positive");
          this.maxSize = e;
        }
        get(e) {
          const t = this.nodes.get(e);
          if (t) return this.markNewest(t), t.value;
        }
        set(e, t) {
          const n = this.nodes.get(e);
          if (n) {
            n.value = t, this.markNewest(n);
            return;
          }
          if (this.nodes.size >= this.maxSize && this.oldest) {
            const s = this.oldest;
            this.detach(s), this.nodes.delete(s.key);
          }
          const r = {
            key: e,
            value: t,
            newer: void 0,
            older: this.newest
          };
          this.newest && (this.newest.newer = r), this.newest = r, this.oldest ??= r, this.nodes.set(e, r);
        }
        has(e) {
          return this.nodes.has(e);
        }
        delete(e) {
          const t = this.nodes.get(e);
          return t ? (this.detach(t), this.nodes.delete(e)) : !1;
        }
        clear() {
          this.nodes.clear(), this.newest = void 0, this.oldest = void 0;
        }
        get size() {
          return this.nodes.size;
        }
        entries() {
          const e = [];
          for (let t = this.oldest; t; t = t.newer) e.push([t.key, t.value]);
          return e;
        }
        markNewest(e) {
          e !== this.newest && (this.detach(e), e.older = this.newest, this.newest && (this.newest.newer = e), this.newest = e, this.oldest ??= e);
        }
        detach(e) {
          e.older && (e.older.newer = e.newer), e.newer && (e.newer.older = e.older), this.oldest === e && (this.oldest = e.newer), this.newest === e && (this.newest = e.older), e.older = void 0, e.newer = void 0;
        }
      };
    }
  }),
  lL,
  Dye,
  Oye,
  Lye,
  Es,
  Uye,
  xye,
  zlt = g({
    "ai-code-tracking.ts"() {
      "use strict";

      p(), kl(), Klt(), lL = 1024 * 1024, Dye = 10080 * 60 * 1e3, Oye = 1e4, Lye = 500, Es = 900, Uye = 5e3, xye = class {
        constructor(e, t, n) {
          if (this.transactionQueue = Promise.resolve(), this.isClosing = !1, !e) throw new Error("SqliteAdapter is required. This package has no SQLite dependencies - you must provide an adapter.");
          this.adapter = e, this.dbPath = t, this.hashCache = new cL(n?.hashCacheSize ?? Oye), this.scoredCommitsCache = new cL(n?.scoredCommitsCacheSize ?? Lye);
        }
        async runExclusiveTransactionSection(e) {
          if (this.isClosing) throw new Error("AiCodeTrackingStorage is closing");
          const t = this.transactionQueue;
          let n = () => {};
          this.transactionQueue = new Promise(r => {
            n = r;
          }), await t;
          try {
            return await e();
          } finally {
            n();
          }
        }
        async withTransaction(e) {
          if (this.isClosing) throw new Error("AiCodeTrackingStorage is closing");
          this.db || (await this.initialize());
          const t = this.db;
          return this.runExclusiveTransactionSection(async () => {
            let n = !1;
            try {
              await t.run("BEGIN TRANSACTION"), n = !0;
              const r = await e(t);
              return await t.run("COMMIT"), r;
            } catch (r) {
              if (n) try {
                await t.run("ROLLBACK");
              } catch {}
              throw r;
            }
          });
        }
        async initialize() {
          if (this.db) return;
          this.db = await this.adapter.openDatabase(this.dbPath), await this.db.run(`
      CREATE TABLE IF NOT EXISTS ai_code_hashes (
        hash TEXT PRIMARY KEY,
        source TEXT NOT NULL,
        fileExtension TEXT,
        fileName TEXT,
        requestId TEXT,
        conversationId TEXT,
        timestamp INTEGER,
        model TEXT,
        createdAt INTEGER NOT NULL
      )
    `);
          try {
            await this.db.run(`
        ALTER TABLE ai_code_hashes ADD COLUMN model TEXT
      `);
          } catch {}
          await this.db.run(`
      CREATE INDEX IF NOT EXISTS idx_ai_code_hashes_createdAt
      ON ai_code_hashes(createdAt)
    `), await this.db.run(`
      CREATE TABLE IF NOT EXISTS scored_commits (
        commitHash TEXT NOT NULL,
        branchName TEXT NOT NULL,
        scoredAt INTEGER NOT NULL,
        PRIMARY KEY (commitHash, branchName)
      )
    `);
          const e = ["linesAdded INTEGER", "linesDeleted INTEGER", "tabLinesAdded INTEGER", "tabLinesDeleted INTEGER", "composerLinesAdded INTEGER", "composerLinesDeleted INTEGER", "humanLinesAdded INTEGER", "humanLinesDeleted INTEGER", "blankLinesAdded INTEGER", "blankLinesDeleted INTEGER", "commitMessage TEXT", "commitDate TEXT", "v1AiPercentage TEXT", "v2AiPercentage TEXT"];
          for (const n of e) try {
            await this.db.run(`ALTER TABLE scored_commits ADD COLUMN ${n}`);
          } catch {}
          await this.db.run(`
      CREATE INDEX IF NOT EXISTS idx_scored_commits_scoredAt
      ON scored_commits(scoredAt)
    `), await this.db.run(`
      CREATE TABLE IF NOT EXISTS tracking_state (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL
      )
    `), await this.db.run(`
      CREATE TABLE IF NOT EXISTS conversation_summaries (
        conversationId TEXT PRIMARY KEY,
        title TEXT,
        tldr TEXT,
        overview TEXT,
        summaryBullets TEXT,
        model TEXT,
        mode TEXT,
        updatedAt INTEGER NOT NULL
      )
    `), await this.db.run(`
      CREATE INDEX IF NOT EXISTS idx_conversation_summaries_updatedAt
      ON conversation_summaries(updatedAt)
    `), await this.db.run(`
      CREATE TABLE IF NOT EXISTS tracked_file_content (
        gitPath TEXT PRIMARY KEY,
        content TEXT NOT NULL,
        conversationId TEXT,
        model TEXT,
        fileExtension TEXT,
        createdAt INTEGER NOT NULL
      )
    `), await this.db.run(`
      CREATE INDEX IF NOT EXISTS idx_tracked_file_content_createdAt
      ON tracked_file_content(createdAt)
    `), await this.db.run(`
      CREATE TABLE IF NOT EXISTS ai_deleted_files (
        gitPath TEXT NOT NULL,
        composerId TEXT,
        conversationId TEXT,
        model TEXT,
        deletedAt INTEGER NOT NULL,
        PRIMARY KEY (gitPath, deletedAt)
      )
    `), await this.db.run(`
      CREATE INDEX IF NOT EXISTS idx_ai_deleted_files_deletedAt
      ON ai_deleted_files(deletedAt)
    `);
          const t = Date.now() - Dye;
          await this.db.run("DELETE FROM tracked_file_content WHERE createdAt < ?", [t]), await this.db.run("DELETE FROM ai_deleted_files WHERE deletedAt < ?", [t]);
        }
        async storeHashes(e) {
          if (this.db || (await this.initialize()), e.length === 0) return;
          const t = Date.now(),
            n = `
      INSERT OR REPLACE INTO ai_code_hashes
      (hash, source, fileExtension, fileName, requestId, conversationId, timestamp, model, createdAt)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
          await this.withTransaction(async r => {
            for (const {
              hash: s,
              metadata: i
            } of e) {
              let a = i.conversationId ?? null;
              i.source === "tab" && a && (console.warn(`[AiCodeTracking] Attempted to store TAB source with conversationId for hash ${s}. Clearing conversationId to prevent data corruption.`), a = null), await r.run(n, [s, i.source, i.fileExtension ?? null, i.fileName ?? null, i.requestId ?? null, a, i.timestamp ?? null, i.model ?? null, t]);
            }
          });
          for (const {
            hash: r,
            metadata: s
          } of e) {
            const i = s.source === "tab" && s.conversationId ? {
              ...s,
              conversationId: void 0
            } : s;
            this.hashCache.set(r, i);
          }
        }
        async storeHash(e, t) {
          return this.storeHashes([{
            hash: e,
            metadata: t
          }]);
        }
        async recordAiDeletedFile(e, t) {
          this.db || (await this.initialize());
          const n = Date.now();
          await this.db.run("INSERT OR IGNORE INTO ai_deleted_files (gitPath, composerId, conversationId, model, deletedAt) VALUES (?, ?, ?, ?, ?)", [e, t?.composerId ?? null, t?.conversationId ?? null, t?.model ?? null, n]);
        }
        async getAiDeletedFiles(e, t) {
          if (!this.db || e.length === 0) return new Set();
          const n = e.map(() => "?").join(","),
            r = [...e];
          let s = `SELECT DISTINCT gitPath FROM ai_deleted_files WHERE gitPath IN (${n})`;
          t !== void 0 && (s += " AND deletedAt <= ?", r.push(t));
          const i = await this.db.all(s, r);
          return new Set(i.map(a => a.gitPath));
        }
        async getHashes(e, t) {
          if (this.db || (await this.initialize()), e.length === 0) return {};
          const n = {},
            r = [],
            s = t?.minCreatedAt === void 0 && t?.maxCreatedAt === void 0;
          if (s) for (const i of e) {
            const a = this.hashCache.get(i);
            a !== void 0 ? a !== null && (n[i] = a) : r.push(i);
          } else for (const i of e) r.push(i);
          if (r.length > 0) {
            const i = this.db,
              a = new Set(),
              o = t?.minCreatedAt !== void 0,
              l = t?.maxCreatedAt !== void 0,
              d = (o ? 1 : 0) + (l ? 1 : 0),
              u = Es - d;
            for (let m = 0; m < r.length; m += u) {
              const f = r.slice(m, m + u);
              let T = `SELECT * FROM ai_code_hashes WHERE hash IN (${f.map(() => "?").join(",")})`;
              const S = [...f];
              o && (T += " AND createdAt >= ?", S.push(t.minCreatedAt)), l && (T += " AND createdAt <= ?", S.push(t.maxCreatedAt)), T += " ORDER BY source != 'human' DESC, source = 'composer' DESC, model IS NULL, createdAt DESC";
              const k = await i.all(T, S),
                y = new Set(),
                b = new Map();
              for (const I of k) {
                if (b.has(I.hash) && b.get(I.hash) !== I.source && console.warn(`[AiCodeTracking] Hash collision detected for hash ${I.hash}: found both ${b.get(I.hash)} and ${I.source} sources. Preferring AI sources over HUMAN, then COMPOSER over TAB.`), y.has(I.hash)) continue;
                b.set(I.hash, I.source);
                let B = I.conversationId ?? void 0;
                I.source === "tab" && B && (console.warn(`[AiCodeTracking] Found TAB source with conversationId for hash ${I.hash}. This may indicate a hash collision or data corruption. Clearing conversationId.`), B = void 0);
                const x = {
                  source: I.source,
                  fileExtension: I.fileExtension ?? void 0,
                  fileName: I.fileName ?? void 0,
                  requestId: I.requestId ?? void 0,
                  conversationId: B,
                  timestamp: I.timestamp ?? void 0,
                  model: I.model ?? void 0
                };
                n[I.hash] = x, a.add(I.hash), y.add(I.hash), this.hashCache.set(I.hash, x);
              }
            }
            if (s) for (const m of r) a.has(m) || this.hashCache.set(m, null);
          }
          return n;
        }
        async getHash(e) {
          return (await this.getHashes([e]))[e];
        }
        async hasHashes(e) {
          if (this.db || (await this.initialize()), e.length === 0) return [];
          const t = this.db,
            n = [];
          for (let r = 0; r < e.length; r += Es) {
            const s = e.slice(r, r + Es),
              i = s.map(() => "?").join(","),
              a = await t.all(`SELECT hash FROM ai_code_hashes WHERE hash IN (${i})`, s);
            n.push(...a.map(o => o.hash));
          }
          return n;
        }
        async hasHash(e) {
          return (await this.hasHashes([e])).includes(e);
        }
        async markCommitsScored(e) {
          if (this.db || (await this.initialize()), e.length === 0) return;
          const t = Date.now(),
            n = `
      INSERT OR REPLACE INTO scored_commits (
        commitHash, branchName, scoredAt,
        linesAdded, linesDeleted,
        tabLinesAdded, tabLinesDeleted,
        composerLinesAdded, composerLinesDeleted,
        humanLinesAdded, humanLinesDeleted,
        blankLinesAdded, blankLinesDeleted,
        commitMessage, commitDate,
        v1AiPercentage, v2AiPercentage
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
          await this.withTransaction(async r => {
            for (const {
              commitHash: s,
              branchName: i,
              scoreData: a
            } of e) await r.run(n, [s, i, t, a?.linesAdded ?? null, a?.linesDeleted ?? null, a?.tabLinesAdded ?? null, a?.tabLinesDeleted ?? null, a?.composerLinesAdded ?? null, a?.composerLinesDeleted ?? null, a?.humanLinesAdded ?? null, a?.humanLinesDeleted ?? null, a?.blankLinesAdded ?? null, a?.blankLinesDeleted ?? null, a?.commitMessage ?? null, a?.commitDate ?? null, a?.v1AiPercentage ?? null, a?.v2AiPercentage ?? null]);
          });
          for (const {
            commitHash: r,
            branchName: s
          } of e) this.scoredCommitsCache.set(`${r}:${s}`, !0);
        }
        async markCommitScored(e, t, n) {
          return this.markCommitsScored([{
            commitHash: e,
            branchName: t,
            scoreData: n
          }]);
        }
        async areCommitsScored(e) {
          if (this.db || (await this.initialize()), e.length === 0) return [];
          const t = [],
            n = [];
          for (const {
            commitHash: r,
            branchName: s
          } of e) {
            const i = `${r}:${s}`;
            this.scoredCommitsCache.has(i) ? this.scoredCommitsCache.get(i) && t.push(i) : n.push({
              commitHash: r,
              branchName: s
            });
          }
          if (n.length > 0) {
            const r = this.db,
              s = new Set(),
              i = Math.floor(Es / 2);
            for (let a = 0; a < n.length; a += i) {
              const o = n.slice(a, a + i),
                l = o.map(() => "(commitHash = ? AND branchName = ?)").join(" OR "),
                d = o.flatMap(m => [m.commitHash, m.branchName]),
                u = await r.all(`SELECT commitHash, branchName FROM scored_commits WHERE ${l}`, d);
              for (const m of u) {
                const f = `${m.commitHash}:${m.branchName}`;
                t.push(f), s.add(f), this.scoredCommitsCache.set(f, !0);
              }
            }
            for (const {
              commitHash: a,
              branchName: o
            } of n) {
              const l = `${a}:${o}`;
              s.has(l) || this.scoredCommitsCache.set(l, !1);
            }
          }
          return t;
        }
        async isCommitScored(e, t) {
          return (await this.areCommitsScored([{
            commitHash: e,
            branchName: t
          }])).includes(`${e}:${t}`);
        }
        async getTrackingStartTime() {
          if (this.trackingStartTimeCache !== void 0) return this.trackingStartTimeCache;
          this.db || (await this.initialize());
          const t = await this.db.get("SELECT value FROM tracking_state WHERE key = ?", ["trackingStartTime"]);
          if (t) try {
            const n = JSON.parse(t.value);
            return typeof n.timestamp == "number" ? (this.trackingStartTimeCache = n.timestamp, n.timestamp) : void 0;
          } catch {
            return;
          }
        }
        async setTrackingStartTime(e) {
          this.db || (await this.initialize()), await this.db.run("INSERT OR REPLACE INTO tracking_state (key, value) VALUES (?, ?)", ["trackingStartTime", JSON.stringify({
            timestamp: e
          })]), this.trackingStartTimeCache = e;
        }
        async getOrCreateAllAiTrackingStartTime(e) {
          if (this.allAiTrackingStartTimeCache !== void 0) return this.allAiTrackingStartTimeCache;
          this.db || (await this.initialize()), await this.db.run("INSERT OR IGNORE INTO tracking_state (key, value) VALUES (?, ?)", ["allAiTrackingStartTime", JSON.stringify({
            timestamp: e
          })]);
          const t = await this.db.get("SELECT value FROM tracking_state WHERE key = ?", ["allAiTrackingStartTime"]);
          if (!t) throw new Error("Failed to initialize all-AI tracking start time");
          try {
            const n = JSON.parse(t.value);
            if (typeof n == "object" && n !== null && "timestamp" in n && typeof n.timestamp == "number") return this.allAiTrackingStartTimeCache = n.timestamp, n.timestamp;
          } catch {}
          throw new Error("Invalid all-AI tracking start time");
        }
        async deleteHashesBefore(e) {
          this.db || (await this.initialize());
          const t = this.db,
            r = (await t.get("SELECT COUNT(*) as count FROM ai_code_hashes WHERE createdAt < ?", [e]))?.count ?? 0;
          return r > 0 && (await t.run("DELETE FROM ai_code_hashes WHERE createdAt < ?", [e]), this.hashCache.clear()), r;
        }
        async getLastScoredCommitTime() {
          return this.db || (await this.initialize()), (await this.db.get("SELECT MAX(scoredAt) as maxScoredAt FROM scored_commits"))?.maxScoredAt ?? void 0;
        }
        async getStats() {
          this.db || (await this.initialize());
          const e = this.db,
            t = await e.get("SELECT COUNT(*) as count, MIN(createdAt) as oldest, MAX(createdAt) as newest FROM ai_code_hashes"),
            n = await e.get("SELECT COUNT(*) as count FROM scored_commits");
          return {
            hashCount: t?.count ?? 0,
            scoredCommitCount: n?.count ?? 0,
            oldestHashCreatedAt: t?.oldest ?? void 0,
            newestHashCreatedAt: t?.newest ?? void 0
          };
        }
        clearCaches() {
          this.hashCache.clear(), this.scoredCommitsCache.clear(), this.trackingStartTimeCache = void 0, this.allAiTrackingStartTimeCache = void 0;
        }
        getCacheStats() {
          return {
            hashCacheSize: this.hashCache.size,
            scoredCommitsCacheSize: this.scoredCommitsCache.size,
            trackingStartTimeCached: this.trackingStartTimeCache !== void 0
          };
        }
        async storeConversationSummary(e) {
          this.db || (await this.initialize());
          const t = e.updatedAt ?? Date.now();
          await this.db.run(`INSERT OR REPLACE INTO conversation_summaries
       (conversationId, title, tldr, overview, summaryBullets, model, mode, updatedAt)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`, [e.conversationId, e.title ?? null, e.tldr ?? null, e.overview ?? null, JSON.stringify(e.summaryBullets ?? []), e.model ?? null, e.mode ?? null, t]);
        }
        async storeConversationSummaries(e) {
          if (this.db || (await this.initialize()), e.length === 0) return;
          const t = Date.now();
          await this.withTransaction(async n => {
            for (const r of e) {
              const s = r.updatedAt ?? t;
              await n.run(`INSERT OR REPLACE INTO conversation_summaries
           (conversationId, title, tldr, overview, summaryBullets, model, mode, updatedAt)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`, [r.conversationId, r.title ?? null, r.tldr ?? null, r.overview ?? null, JSON.stringify(r.summaryBullets ?? []), r.model ?? null, r.mode ?? null, s]);
            }
          });
        }
        async getConversationSummaryTimestamps(e) {
          if (this.db || (await this.initialize()), e.length === 0) return {};
          const t = this.db,
            n = {};
          for (let r = 0; r < e.length; r += Es) {
            const s = e.slice(r, r + Es),
              i = s.map(() => "?").join(","),
              a = await t.all(`SELECT conversationId, updatedAt FROM conversation_summaries WHERE conversationId IN (${i})`, s);
            for (const o of a) n[o.conversationId] = o.updatedAt;
          }
          return n;
        }
        async getConversationSummaries(e) {
          if (this.db || (await this.initialize()), e.length === 0) return {};
          const t = this.db,
            n = {};
          for (let r = 0; r < e.length; r += Es) {
            const s = e.slice(r, r + Es),
              i = s.map(() => "?").join(","),
              a = await t.all(`SELECT * FROM conversation_summaries WHERE conversationId IN (${i})`, s);
            for (const o of a) {
              let l = [];
              if (o.summaryBullets) try {
                const d = JSON.parse(o.summaryBullets);
                l = Array.isArray(d) ? d : [];
              } catch {
                l = [];
              }
              n[o.conversationId] = {
                conversationId: o.conversationId,
                title: o.title,
                tldr: o.tldr,
                overview: o.overview,
                summaryBullets: l,
                model: o.model,
                mode: o.mode,
                updatedAt: o.updatedAt
              };
            }
          }
          return n;
        }
        async getConversationSummary(e) {
          return (await this.getConversationSummaries([e]))[e];
        }
        async storeTrackedFileContent(e, t, n) {
          if (this.db || (await this.initialize()), t.length > lL) return;
          const r = this.db,
            s = Date.now();
          await r.run(`INSERT OR REPLACE INTO tracked_file_content
       (gitPath, content, conversationId, model, fileExtension, createdAt)
       VALUES (?, ?, ?, ?, ?, ?)`, [e, t, n.conversationId ?? null, n.model ?? null, n.fileExtension ?? null, s]);
        }
        async storeTrackedFileContents(e) {
          this.db || (await this.initialize());
          const t = e.filter(r => r.content.length <= lL);
          if (t.length === 0) return;
          const n = Date.now();
          await this.withTransaction(async r => {
            for (const {
              gitPath: s,
              content: i,
              metadata: a
            } of t) await r.run(`INSERT OR REPLACE INTO tracked_file_content
           (gitPath, content, conversationId, model, fileExtension, createdAt)
           VALUES (?, ?, ?, ?, ?, ?)`, [s, i, a.conversationId ?? null, a.model ?? null, a.fileExtension ?? null, n]);
          });
        }
        async getTrackedFileContents(e) {
          if (this.db || (await this.initialize()), e.length === 0) return {};
          const t = this.db,
            n = {};
          for (let r = 0; r < e.length; r += Es) {
            const s = e.slice(r, r + Es),
              i = s.map(() => "?").join(","),
              a = await t.all(`SELECT * FROM tracked_file_content WHERE gitPath IN (${i})`, s);
            for (const o of a) n[o.gitPath] = {
              gitPath: o.gitPath,
              content: o.content,
              conversationId: o.conversationId,
              model: o.model,
              fileExtension: o.fileExtension,
              createdAt: o.createdAt
            };
          }
          return n;
        }
        async getTrackedFileContent(e) {
          return (await this.getTrackedFileContents([e]))[e];
        }
        async deleteTrackedFileContents(e) {
          if (this.db || (await this.initialize()), e.length === 0) return;
          const t = this.db;
          for (let n = 0; n < e.length; n += Es) {
            const r = e.slice(n, n + Es),
              s = r.map(() => "?").join(",");
            await t.run(`DELETE FROM tracked_file_content WHERE gitPath IN (${s})`, r);
          }
        }
        async deleteTrackedFileContentBefore(e) {
          this.db || (await this.initialize());
          const t = this.db,
            r = (await t.get("SELECT COUNT(*) as count FROM tracked_file_content WHERE createdAt < ?", [e]))?.count ?? 0;
          return r > 0 && (await t.run("DELETE FROM tracked_file_content WHERE createdAt < ?", [e])), r;
        }
        async getTrackedFilePathsForConversation(e) {
          return this.db || (await this.initialize()), (await this.db.all("SELECT gitPath FROM tracked_file_content WHERE conversationId = ?", [e])).map(r => r.gitPath);
        }
        async close() {
          this.isClosing = !0, await Promise.race([this.transactionQueue.catch(() => {}), new Promise(e => setTimeout(e, Uye))]), this.clearCaches(), this.db && (await this.db.close(), this.db = void 0);
        }
      };
    }
  }),
  Ylt = g({
    "sqlite-storage.ts"() {
      "use strict";

      p();
    }
  }),
  Jlt = g({
    "index.ts"() {
      "use strict";

      p(), Mlt(), xlt(), Wlt(), qlt(), zlt(), Ylt();
    }
  });