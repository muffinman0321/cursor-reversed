function dL(e, t) {
  let n = e;
  const r = t.startsWith(".") ? t.toLowerCase() : `.${t.toLowerCase()}`;
  return n = n.trim(), (r === ".js" || r === ".ts" || r === ".jsx" || r === ".tsx") && (n = n.replace(/\(\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\)\s*=>/g, "$1=>"), n = n.replace(/\$\{\s*([^}]+)\s*\}/g, "${$1}")), r === ".py" && (n = n.replace(/'''/g, '"'), n = n.replace(/"""/g, '"'), n = n.replace(/f"/g, '"'), n = n.replace(/f'/g, '"'), n = n.replace(/([a-zA-Z_][a-zA-Z0-9_]*)\s*=\s*(?![=])/g, "$1=")), r === ".rb" && (n = n.replace(/:\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*=>/g, "$1:"), n = n.replace(/#\{\s*([^}]+)\s*\}/g, "#{$1}")), n = n.replace(/\s+/g, ""), n = n.replace(/'/g, '"'), (r === ".js" || r === ".ts" || r === ".jsx" || r === ".tsx") && (n = n.replace(/`/g, '"')), n = n.replace(/;/g, ""), n = n.replace(/,/g, ""), n;
}
var em = g({
    "line-normalizer.ts"() {
      "use strict";

      p();
    }
  }),
  OE,
  Sl = g({
    "murmurhash.ts"() {
      "use strict";

      p(), OE = class {
        static hash(e, t) {
          let n, r, s, o, l;
          n = e.length & 3;
          const d = e.length - n;
          for (r = t, l = 0; l < d;) o = e.charCodeAt(l) & 255 | (e.charCodeAt(++l) & 255) << 8 | (e.charCodeAt(++l) & 255) << 16 | (e.charCodeAt(++l) & 255) << 24, ++l, o = ((o & 65535) * 3432918353 + (((o >>> 16) * 3432918353 & 65535) << 16) & 4294967295) >>> 0, o = o << 15 | o >>> 17, o = ((o & 65535) * 461845907 + (((o >>> 16) * 461845907 & 65535) << 16) & 4294967295) >>> 0, r ^= o, r = r << 13 | r >>> 19, s = ((r & 65535) * 5 + (((r >>> 16) * 5 & 65535) << 16) & 4294967295) >>> 0, r = (s & 65535) + 27492 + (((s >>> 16) + 58964 & 65535) << 16) >>> 0;
          return o = 0, n >= 3 && (o ^= (e.charCodeAt(l + 2) & 255) << 16), n >= 2 && (o ^= (e.charCodeAt(l + 1) & 255) << 8), n >= 1 && (o ^= e.charCodeAt(l) & 255, o = ((o & 65535) * 3432918353 + (((o >>> 16) * 3432918353 & 65535) << 16) & 4294967295) >>> 0, o = o << 15 | o >>> 17, o = ((o & 65535) * 461845907 + (((o >>> 16) * 461845907 & 65535) << 16) & 4294967295) >>> 0, r ^= o), r ^= e.length, r ^= r >>> 16, r = ((r & 65535) * 2246822507 + (((r >>> 16) * 2246822507 & 65535) << 16) & 4294967295) >>> 0, r ^= r >>> 13, r = ((r & 65535) * 3266489909 + (((r >>> 16) * 3266489909 & 65535) << 16) & 4294967295) >>> 0, r ^= r >>> 16, (r >>> 0).toString(16);
        }
      };
    }
  }),
  Xlt = g({
    "agent-commit-hashes.ts"() {
      "use strict";

      p(), jf(), em(), Sl(), kl();
    }
  }),
  Fye = g({
    "change-id.ts"() {
      "use strict";

      p(), Sl();
    }
  }),
  Qlt = g({
    "command-filter.ts"() {
      "use strict";

      p();
    }
  }),
  Zlt = g({
    "diff-utils.ts"() {
      "use strict";

      p();
    }
  }),
  edt = g({
    "format-detection.ts"() {
      "use strict";

      p(), em(), Sl(), kl();
    }
  });
function tdt(e, t, n, r, s, i = {}) {
  const {
      normalizeLines: a = !0
    } = i,
    o = s.fileExtension || Pye(e),
    l = [],
    d = Date.now();
  for (const u of r) {
    for (let m = u.original.startLineNumber; m < u.original.endLineNumberExclusive; m++) {
      const f = m - 1;
      if (f < 0 || f >= t.length) continue;
      const v = t[f],
        T = a ? dL(v, o) : v;
      if (!T.trim()) continue;
      const S = `${e}:-${T}`,
        k = OE.hash(S, 0);
      l.push({
        hash: k,
        metadata: {
          ...s,
          fileExtension: o,
          timestamp: d
        },
        operationType: "deletion"
      });
    }
    for (let m = u.modified.startLineNumber; m < u.modified.endLineNumberExclusive; m++) {
      const f = m - 1;
      if (f < 0 || f >= n.length) continue;
      const v = n[f],
        T = a ? dL(v, o) : v;
      if (!T.trim()) continue;
      const S = `${e}:+${T}`,
        k = OE.hash(S, 0);
      l.push({
        hash: k,
        metadata: {
          ...s,
          fileExtension: o,
          timestamp: d
        },
        operationType: "addition"
      });
    }
  }
  return l;
}
var ndt = g({
    "generate-hashes.ts"() {
      "use strict";

      p(), jf(), em(), Sl(), kl();
    }
  }),
  rdt = g({
    "hash-line.ts"() {
      "use strict";

      p(), em(), Sl();
    }
  }),
  sdt = g({
    "normalize-ai-line-ranges.ts"() {
      "use strict";

      p(), kl();
    }
  }),
  idt = g({
    "score-all-ai-commit.ts"() {
      "use strict";

      p();
    }
  });
function Wye(e, t) {
  const n = `${e}:${t}`;
  return OE.hash(n, 0);
}
function adt(e, t, n, r) {
  const s = [];
  if (s.push(Wye(e, t)), r) {
    const i = t.charAt(0),
      a = t.slice(1),
      o = dL(a, n);
    if (o !== a) {
      const l = i + o;
      s.push(Wye(e, l));
    }
  }
  return s;
}
function odt(e, t = {}) {
  const {
      normalizeLines: n = !0
    } = t,
    r = [];
  for (const s of e) {
    const i = s.to || s.from || "";
    if (!i) continue;
    const a = Pye(i);
    for (const o of s.chunks || []) for (const l of o.changes || []) {
      if (l.type !== "add" && l.type !== "del" || !l.content) continue;
      const d = l.content,
        u = adt(i, d, a, n);
      r.push(...u);
    }
  }
  return r;
}
var cdt = g({
    "score-commit.ts"() {
      "use strict";

      p(), Fye(), jf(), em(), Sl(), kl();
    }
  }),
  ldt = g({
    "index.ts"() {
      "use strict";

      p(), Xlt(), Fye(), Qlt(), Zlt(), edt(), ndt(), jf(), rdt(), em(), Sl(), sdt(), idt(), cdt(), kl();
    }
  });
import * as ddt from "fs";
var Bye,
  Hf,
  udt = g({
    "agentAnalyticsOperationsService.js"() {
      "use strict";

      p(), j(), be(), ze(), te(), Ilt(), Jlt(), ldt(), Bye = class {
        async openDatabase(e) {
          const t = await import("@vscode/sqlite3");
          return new Promise((n, r) => {
            const s = new t.default.Database(e, i => {
              if (i) return r(i);
              n({
                run: (o, l) => new Promise((d, u) => {
                  s.run(o, l || [], function (m) {
                    if (m) return u(m);
                    d();
                  });
                }),
                get: (o, l) => new Promise((d, u) => {
                  s.get(o, l || [], (m, f) => {
                    if (m) return u(m);
                    d(f);
                  });
                }),
                all: (o, l) => new Promise((d, u) => {
                  s.all(o, l || [], (m, f) => {
                    if (m) return u(m);
                    d(f || []);
                  });
                }),
                close: () => new Promise((o, l) => {
                  s.close(d => {
                    if (d) return l(d);
                    o();
                  });
                })
              });
            });
          });
        }
        async closeDatabase(e) {
          return e.close();
        }
      }, Hf = class extends Y {
        constructor(e, t) {
          super(), this.logService = e, this.environmentService = t, this.gitOperations = new Iye(), this.cleanupIntervalId = setInterval(() => {
            this.cleanupOldHashes(this.aiCodeTrackingStorage ?? void 0).catch(n => {
              this.logService.error("[AgentAnalyticsOperationsMainService] Error during periodic cleanup:", n);
            });
          }, 1440 * 60 * 1e3), this._register({
            dispose: async () => {
              if (this.cleanupIntervalId && (clearInterval(this.cleanupIntervalId), this.cleanupIntervalId = void 0), this.storageInitializationPromise) try {
                await this.storageInitializationPromise;
              } catch {}
              if (this.aiCodeTrackingStorage) {
                try {
                  await this.aiCodeTrackingStorage.close();
                } catch (n) {
                  this.logService.error("[AgentAnalyticsOperationsMainService] Error closing storage:", n);
                }
                this.aiCodeTrackingStorage = void 0;
              }
              this.storageInitializationPromise = void 0;
            }
          });
        }
        async getStorage() {
          return this.aiCodeTrackingStorage ? this.aiCodeTrackingStorage : this.storageInitializationPromise ? await this.storageInitializationPromise : (this.storageInitializationPromise = (async () => {
            try {
              const e = await this.getAiCodeTrackingDbPath(),
                t = it(e);
              await ddt.promises.mkdir(t, {
                recursive: !0
              });
              const n = new Bye(),
                r = new xye(n, e);
              return await r.initialize(), this.aiCodeTrackingStorage = r, await this.cleanupOldHashes(r), r;
            } catch (e) {
              throw this.storageInitializationPromise = void 0, e;
            }
          })(), await this.storageInitializationPromise);
        }
        async cleanupOldHashes(e) {
          try {
            const t = e ?? (await this.getStorage()),
              n = Date.now() - 720 * 60 * 60 * 1e3,
              r = await t.deleteHashesBefore(n);
            r > 0 && this.logService.debug(`[AgentAnalyticsOperationsMainService] Cleaned up ${r} AI code hashes older than 1 month`);
          } catch (t) {
            this.logService.error("[AgentAnalyticsOperationsMainService] Error cleaning up old hashes:", t);
          }
        }
        async getGitRoot(e) {
          try {
            return await this.gitOperations.getGitRoot(e);
          } catch (t) {
            this.logService.debug("[AgentAnalyticsOperationsMainService] Error getting git root:", t);
            return;
          }
        }
        async getRemotes(e) {
          try {
            return await this.gitOperations.getRemotes(e);
          } catch (t) {
            return this.logService.debug("[AgentAnalyticsOperationsMainService] Error getting remotes:", t), [];
          }
        }
        async getGitUser(e) {
          try {
            return await this.gitOperations.getGitUser(e);
          } catch (t) {
            this.logService.debug("[AgentAnalyticsOperationsMainService] Error getting git user:", t);
            return;
          }
        }
        async getCommitsByAuthor(e, t, n, r, s) {
          const i = typeof t == "string" ? {
            author: t,
            limit: n ?? 0,
            sinceMs: r,
            allRefs: s
          } : t;
          try {
            const a = i.useGitOperationsBindingFix ? this.gitOperations.getCommitsByAuthor.bind(this.gitOperations) : this.gitOperations.getCommitsByAuthor;
            return a.length <= 2 ? await a(e, i) : await a(e, i.author, i.limit, i.sinceMs, i.allRefs);
          } catch (a) {
            return this.logService.debug("[AgentAnalyticsOperationsMainService] Error getting commits by author:", a), [];
          }
        }
        async getRecentCommits(e, t, n) {
          try {
            return await this.gitOperations.getRecentCommits(e, t, n);
          } catch (r) {
            return this.logService.debug("[AgentAnalyticsOperationsMainService] Error getting recent commits:", r), [];
          }
        }
        async getCurrentBranch(e) {
          try {
            return await this.gitOperations.getCurrentBranch(e);
          } catch (t) {
            this.logService.debug("[AgentAnalyticsOperationsMainService] Error getting current branch:", t);
            return;
          }
        }
        async getDefaultBranch(e) {
          try {
            return await this.gitOperations.getDefaultBranch(e);
          } catch (t) {
            this.logService.debug("[AgentAnalyticsOperationsMainService] Error getting default branch:", t);
            return;
          }
        }
        async getUpstreamUrl(e) {
          try {
            return await this.gitOperations.getUpstreamUrl(e);
          } catch (t) {
            this.logService.debug("[AgentAnalyticsOperationsMainService] Error getting upstream URL:", t);
            return;
          }
        }
        async getSubmodules(e) {
          try {
            return await this.gitOperations.getSubmodules(e);
          } catch (t) {
            this.logService.debug("[AgentAnalyticsOperationsMainService] Error getting submodules:", t);
            return;
          }
        }
        async commitExists(e, t) {
          try {
            return await this.gitOperations.commitExists(e, t);
          } catch (n) {
            return this.logService.debug("[AgentAnalyticsOperationsMainService] Error checking commit exists:", n), !1;
          }
        }
        async hashObject(e, t) {
          try {
            return await this.gitOperations.hashObject(e, t);
          } catch (n) {
            throw this.logService.error("[AgentAnalyticsOperationsMainService] Error hashing object:", n), n;
          }
        }
        async catBlob(e, t) {
          try {
            return await this.gitOperations.catBlob(e, t);
          } catch (n) {
            throw this.logService.error("[AgentAnalyticsOperationsMainService] Error reading blob:", n), n;
          }
        }
        async discoverRepos(e) {
          try {
            return await jlt(this.gitOperations, e);
          } catch (t) {
            return this.logService.debug("[AgentAnalyticsOperationsMainService] Error discovering repos:", t), [];
          }
        }
        async getRepoInfo(e) {
          try {
            return await Hlt(this.gitOperations, e);
          } catch (t) {
            return this.logService.debug("[AgentAnalyticsOperationsMainService] Error getting repo info:", t), {
              branchName: void 0,
              repoName: void 0,
              primaryBranch: void 0,
              isPrimaryBranch: void 0
            };
          }
        }
        async getUserCommits(e, t) {
          try {
            return await Alt(this.gitOperations, e, t);
          } catch (n) {
            this.logService.debug("[AgentAnalyticsOperationsMainService] Error getting user commits:", n);
            return;
          }
        }
        async gitRelativePath(e, t) {
          try {
            return await Ult(this.gitOperations, e, t);
          } catch (n) {
            return this.logService.debug("[AgentAnalyticsOperationsMainService] Error getting git relative path:", n), t ?? e;
          }
        }
        async getAiCodeTrackingDbPath() {
          const e = this.environmentService.userHome.fsPath;
          return L(e, ".cursor", "ai-tracking", "ai-code-tracking.db");
        }
        async storeAiCodeHashes(e, t, n, r, s) {
          try {
            const i = tdt(e, t, n, r, s, {
              normalizeLines: !0
            });
            return i.length > 0 && (await (await this.getStorage()).storeHashes(i.map(({
              operationType: o,
              ...l
            }) => l))), i;
          } catch (i) {
            throw this.logService.error("[AgentAnalyticsOperationsMainService] Error storing AI code hashes:", i), i;
          }
        }
        async storePreGeneratedHashes(e) {
          try {
            await (await this.getStorage()).storeHashes(e);
          } catch (t) {
            throw this.logService.error("[AgentAnalyticsOperationsMainService] Error storing pre-generated AI code hashes:", t), t;
          }
        }
        async getAiCodeHashes(e, t, n, r) {
          try {
            let s, i, a;
            t !== void 0 && typeof t == "object" && t !== null ? (s = odt(e, t), i = n, a = r) : (s = e, i = t, a = n);
            const l = await this.getStorage(),
              d = i !== void 0 || a !== void 0;
            return await l.getHashes(s, d ? {
              minCreatedAt: i,
              maxCreatedAt: a
            } : void 0);
          } catch (s) {
            throw this.logService.error("[AgentAnalyticsOperationsMainService] Error getting AI code hashes:", s), s;
          }
        }
        async markCommitsScored(e) {
          try {
            await (await this.getStorage()).markCommitsScored(e);
          } catch (t) {
            throw this.logService.error("[AgentAnalyticsOperationsMainService] Error marking commits as scored:", t), t;
          }
        }
        async areCommitsScored(e) {
          try {
            return await (await this.getStorage()).areCommitsScored(e);
          } catch (t) {
            throw this.logService.error("[AgentAnalyticsOperationsMainService] Error checking if commits are scored:", t), t;
          }
        }
        async getTrackingStartTime() {
          try {
            return await (await this.getStorage()).getTrackingStartTime();
          } catch (e) {
            throw this.logService.error("[AgentAnalyticsOperationsMainService] Error getting tracking start time:", e), e;
          }
        }
        async setTrackingStartTime(e) {
          try {
            await (await this.getStorage()).setTrackingStartTime(e);
          } catch (t) {
            throw this.logService.error("[AgentAnalyticsOperationsMainService] Error setting tracking start time:", t), t;
          }
        }
        async getOrCreateAllAiTrackingStartTime(e) {
          try {
            return await (await this.getStorage()).getOrCreateAllAiTrackingStartTime(e);
          } catch (t) {
            throw this.logService.error("[AgentAnalyticsOperationsMainService] Error initializing all-AI tracking start time:", t), t;
          }
        }
        async storeConversationSummary(e) {
          try {
            await (await this.getStorage()).storeConversationSummary(e);
          } catch (t) {
            throw this.logService.error("[AgentAnalyticsOperationsMainService] Error storing conversation summary:", t), t;
          }
        }
        async storeConversationSummaries(e) {
          try {
            await (await this.getStorage()).storeConversationSummaries(e);
          } catch (t) {
            throw this.logService.error("[AgentAnalyticsOperationsMainService] Error storing conversation summaries:", t), t;
          }
        }
        async getConversationSummaries(e) {
          try {
            return await (await this.getStorage()).getConversationSummaries(e);
          } catch (t) {
            throw this.logService.error("[AgentAnalyticsOperationsMainService] Error getting conversation summaries:", t), t;
          }
        }
        async recordAiDeletedFile(e, t) {
          try {
            await (await this.getStorage()).recordAiDeletedFile(e, t);
          } catch (n) {
            throw this.logService.error("[AgentAnalyticsOperationsMainService] Error recording AI deleted file:", n), n;
          }
        }
        async getAiDeletedFiles(e, t) {
          try {
            const r = await (await this.getStorage()).getAiDeletedFiles(e, t);
            return Array.from(r);
          } catch (n) {
            throw this.logService.error("[AgentAnalyticsOperationsMainService] Error getting AI deleted files:", n), n;
          }
        }
      }, Hf = W([w(0, Z), w(1, je)], Hf);
    }
  });
function mdt(e, t, n) {
  const r = e.get(Z),
    s = e.get(je);
  dye(hye, new me(Hf));
  const i = new Hf(r, s);
  n.add(i);
  const a = Oe.fromService(i, n);
  t.registerChannel("agentAnalyticsOperations", a);
}
var pdt = g({
  "initializeMain.js"() {
    "use strict";

    p(), es(), au(), pye(), ze(), te(), tlt(), udt();
  }
});
import * as Gye from "crypto";
import on from "fs";
import * as LE from "path";
async function qf(e, {
  from: t,
  to: n
}, r) {
  const s = Date.now() + r.timeoutMs;
  for (let i = 0;; i++) {
    e.assertHeld();
    try {
      await on.promises.rename(t, n);
      return;
    } catch (a) {
      if (!r.retries(a) || Date.now() >= s) throw a;
    }
    await Rn(Math.min(100, i * 10));
  }
}
function hdt(e, t) {
  const n = LE.join(e, $ye),
    r = fdt(n);
  if (r !== void 0) {
    if (!r.stale) return uL(n, r.pid);
    const l = _dt(n, t);
    if (l !== void 0) return l;
  }
  try {
    on.mkdirSync(n, {
      recursive: !0
    });
  } catch (l) {
    if (pn(l, "EEXIST")) return uL(n, void 0);
    throw l;
  }
  const s = `${process.pid}-${Gye.randomBytes(8).toString("hex")}`,
    i = LE.join(n, s),
    a = on.openSync(i, "wx");
  let o = !1;
  try {
    const l = [];
    for (const d of on.readdirSync(n)) {
      if (d === s) continue;
      const u = gdt(n, d);
      if (u !== void 0) {
        if (!u.stale) return `another agent host updater (pid ${u.pid}) holds ${n}`;
        l.push({
          name: d,
          pid: u.pid,
          why: u.why
        });
      }
    }
    for (const d of l) t.warn(`took over ${n} left by agent host updater pid ${d.pid}, ${d.why}`), on.rmSync(LE.join(n, d.name), {
      force: !0
    });
    return o = !0, new qye({
      lockDir: n,
      entryPath: i,
      fd: a
    }, t);
  } finally {
    o || (on.closeSync(a), on.rmSync(i, {
      force: !0
    }));
  }
}
function gdt(e, t) {
  const n = Hye.exec(t);
  if (n === null) return;
  const r = Number.parseInt(n[1], 10);
  let s;
  try {
    s = on.lstatSync(LE.join(e, t));
  } catch (a) {
    return pn(a, "ENOENT") ? void 0 : {
      pid: r,
      stale: !1
    };
  }
  if (!s.isFile()) return;
  const i = Date.now() - s.mtimeMs;
  return i > tm ? {
    pid: r,
    stale: !0,
    why: `not refreshed for ${Math.round(i / 6e4)} minutes`
  } : lM(r) ? {
    pid: r,
    stale: !1
  } : {
    pid: r,
    stale: !0,
    why: "no longer running"
  };
}
function fdt(e) {
  const t = on.statSync(e, {
    throwIfNoEntry: !1
  });
  if (t === void 0 || t.isDirectory()) return;
  let n = "";
  if (t.isFile()) try {
    n = on.readFileSync(e, "utf8");
  } catch (r) {
    if (pn(r, "ENOENT") || pn(r, "EISDIR")) return;
    throw r;
  }
  return Vye(n, t);
}
function Vye(e, t) {
  const n = Number.parseInt(e, 10);
  if (Number.isInteger(n) && n > 0) return n === process.pid ? {
    pid: n,
    stale: !0,
    why: `pid ${n} reused by this process`
  } : lM(n) ? {
    pid: n,
    stale: !1
  } : {
    pid: n,
    stale: !0,
    why: `pid ${n} no longer running`
  };
  const r = Date.now() - t.mtimeMs;
  return r > tm ? {
    pid: void 0,
    stale: !0,
    why: `not refreshed for ${Math.round(r / 6e4)} minutes`
  } : {
    pid: void 0,
    stale: !1
  };
}
function uL(e, t) {
  return `an agent host updater of an older version${t === void 0 ? "" : ` (pid ${t})`} holds ${e}`;
}
function _dt(e, t) {
  const n = `${e}.older-${process.pid}-${Gye.randomBytes(8).toString("hex")}`;
  on.writeFileSync(n, "", {
    flag: "wx"
  });
  try {
    on.renameSync(e, n);
  } catch (i) {
    on.rmSync(n, {
      force: !0
    });
    const a = on.statSync(e, {
      throwIfNoEntry: !1
    });
    if (a === void 0 || a.isDirectory()) return;
    throw i;
  }
  const r = on.statSync(n),
    s = Vye(r.isFile() ? on.readFileSync(n, "utf8") : "", r);
  if (s.stale) {
    t.warn(`took over ${e} left as a file by an agent host updater of an older version, ${s.why}`), on.rmSync(n, {
      force: !0
    });
    return;
  }
  try {
    on.linkSync(n, e);
  } catch (i) {
    pn(i, "EEXIST") || t.warn(`could not put back ${e}, the lock of an agent host updater of an older version (pid ${s.pid}) claimed for judgment (${Ie(i)}); its holder finds it gone at its next check`);
  }
  return on.unlinkSync(n), uL(e, s.pid);
}
var $ye,
  tm,
  jye,
  Hye,
  yl,
  qye,
  vdt = g({
    "agentHarnessLock.js"() {
      "use strict";

      p(), le(), Ge(), dM(), $ye = ".lock", tm = 30 * 6e4, jye = 6e4, Hye = /^([1-9]\d*)-[0-9a-f]{16}$/, yl = class extends Error {
        constructor(e, t = "was taken over by another agent host updater while this poll held it") {
          super(`the lock at ${e} ${t}`), this.name = "LockLost";
        }
      }, qye = class {
        constructor(e, t) {
          this.entry = e, this.log = t, this.heartbeat = new AT(), this.heartbeat.cancelAndSet(() => this.beat(), jye);
        }
        beat() {
          try {
            if (this.ageMs() > tm || !this.stillHeld()) {
              this.heartbeat.cancel();
              return;
            }
            this.refresh();
          } catch (e) {
            this.log.warn(`could not refresh the lock at ${this.entry.lockDir}: ${Ie(e)}`);
          }
        }
        assertHeld() {
          let e;
          try {
            e = this.ageMs(), e <= tm && this.refresh();
          } catch (t) {
            throw new yl(this.entry.lockDir, `could not be refreshed (${Ie(t)}), and another agent host updater may take it over`);
          }
          if (e > tm) throw this.heartbeat.cancel(), new yl(this.entry.lockDir, `was not refreshed for ${Math.round(e / 6e4)} minutes while this poll held it, long enough for another agent host updater to take it over`);
          if (!this.stillHeld()) throw this.heartbeat.cancel(), new yl(this.entry.lockDir);
        }
        ageMs() {
          return Date.now() - on.fstatSync(this.entry.fd).mtimeMs;
        }
        stillHeld() {
          return on.existsSync(this.entry.entryPath);
        }
        refresh() {
          const e = new Date();
          on.futimesSync(this.entry.fd, e, e);
        }
        release() {
          this.heartbeat.dispose(), on.closeSync(this.entry.fd);
          try {
            on.unlinkSync(this.entry.entryPath);
          } catch (e) {
            pn(e, "ENOENT") || this.log.warn(`could not release the lock at ${this.entry.lockDir}: ${Ie(e)}`);
          }
        }
      };
    }
  });
import * as mL from "path";
import { pathToFileURL as Tdt } from "url";
function kdt(e, t) {
  const {
    min: n,
    max: r
  } = Qye[e];
  return typeof t == "number" && t > 0 ? Math.min(r, Math.max(n, Math.floor(t))) : void 0;
}
function Sdt(e) {
  const t = n => {
    const r = e.flatMap(({
      timing: s
    }) => {
      const i = kdt(n, typeof s == "object" && s !== null ? s[n] : void 0);
      return i === void 0 ? [] : [i];
    });
    return r.length === 0 ? void 0 : Math.max(...r);
  };
  return {
    pollIntervalMs: t("pollIntervalMs"),
    requestIdleTimeoutMs: t("requestIdleTimeoutMs")
  };
}
function ydt(e) {
  const t = /^[a-z][a-z0-9+.-]+:/i.test(e) ? new URL(e) : Tdt(mL.resolve(e));
  if (!["http:", "https:", "file:"].includes(t.protocol)) throw new Error(`${e}: agent harness CDN must be http(s) or file`);
  return t.pathname.endsWith("/") || (t.pathname += "/"), t;
}
function wdt(e, t) {
  const n = e[zye];
  return n === void 0 || n.trim() === "" ? mL.join(t, Y$) : mL.resolve(n);
}
function Edt(e) {
  const t = e === void 0 ? NaN : Number(e);
  if (!(!Number.isFinite(t) || t <= 0)) return Math.max(Jye, Math.floor(t));
}
function bdt(e, t, n) {
  if (t.applicationName === "cursor-alpha") return "stable";
  try {
    return yT(e, t);
  } catch (r) {
    return n.warn(`${Kye} could not read the release track, following stable: ${r instanceof Error ? r.message : String(r)}`), "stable";
  }
}
function Rdt(e) {
  const {
    env: t,
    isBuilt: n
  } = e;
  if (t[UE] === "0") return {
    kind: "off",
    level: "info",
    reason: `disabled by ${UE}=0`
  };
  const r = t[nm]?.trim() ? t[nm] : void 0,
    s = e.productCdnUrl?.trim() ? e.productCdnUrl : void 0,
    i = Bqe(e);
  if (r === void 0 && s !== void 0 && Ih(i) === "other") return {
    kind: "off",
    level: "trace",
    reason: `${nm} unset, and agentHarnessCdnUrl serves the ${ry.join(", ")} release tracks only (this build follows ${i})`
  };
  const a = r ?? s;
  if (a === void 0) return {
    kind: "off",
    level: "trace",
    reason: `no agent harness CDN configured (${nm} unset, no agentHarnessCdnUrl in product.json)`
  };
  const o = r === void 0 ? "agentHarnessCdnUrl" : nm;
  let l;
  try {
    l = ydt(a);
  } catch (u) {
    return {
      kind: "off",
      level: "warn",
      reason: u instanceof Error ? u.message : String(u)
    };
  }
  if (n && l.protocol !== "https:") return {
    kind: "off",
    level: "warn",
    reason: `${o}=${a} is ${l.protocol} \u2014 a built product polls an https: agent harness CDN or nothing (file: and directory CDNs are development-only)`
  };
  const d = t[xE] ?? i;
  return {
    kind: "on",
    rootDir: wdt(t, e.userDataPath),
    baseUrl: l,
    pointerUrl: new URL(Lqe(d), l),
    channel: d,
    channelFrom: t[xE] === void 0 ? "release-track" : "env",
    pollIntervalMs: Edt(t[pL]),
    initialDelayMs: Xye,
    enabledOverride: t[UE] === "1"
  };
}
var UE,
  Kye,
  zye,
  nm,
  xE,
  pL,
  Yye,
  Jye,
  Xye,
  Qye,
  Zye = g({
    "agentHostUpdaterConfig.js"() {
      "use strict";

      p(), pp(), Ah(), UE = "CURSOR_AGENT_HARNESS", Kye = "[AgentHostUpdater]", zye = "CURSOR_AGENT_HARNESS_ROOT", nm = "CURSOR_AGENT_HARNESS_CDN", xE = "CURSOR_AGENT_HARNESS_CHANNEL", pL = "CURSOR_AGENT_HARNESS_POLL_MS", Yye = 300 * 1e3, Jye = 5 * 1e3, Xye = 15 * 1e3, Qye = {
        pollIntervalMs: {
          min: 60 * 1e3,
          max: 1440 * 60 * 1e3
        },
        requestIdleTimeoutMs: {
          min: 10 * 1e3,
          max: 300 * 1e3
        }
      };
    }
  });
import * as rm from "fs";
import * as Cdt from "os";
import * as Idt from "path";
function Adt({
  generation: e,
  previous: t
}) {
  return t === void 0 ? "first_install" : t === Hr ? "from_floor" : t === e ? "repair" : "update";
}
function Kf({
  channel: e,
  moduleVersion: t,
  moduleSequence: n
}) {
  const r = Ih(e);
  return r === "other" ? {
    module_channel: r,
    module_version: "other"
  } : {
    module_channel: r,
    module_version: t,
    ...H$e(n)
  };
}
function Mdt({
  kind: e,
  ...t
}) {
  return {
    kind: e,
    ...Kf(t)
  };
}
function Pdt({
  result: e,
  ...t
}) {
  return {
    result: e,
    ...Kf(t)
  };
}
function Ndt({
  channel: e,
  generation: t,
  sequence: n,
  status: r,
  enforced: s
}) {
  return {
    status: r,
    enforced: String(s),
    ...Kf({
      channel: e,
      moduleVersion: t.slice(0, 12),
      moduleSequence: n
    })
  };
}
function Ddt({
  current: e,
  latest: t,
  cantRun: n,
  held: r
}) {
  return e === void 0 ? r ? "held" : "none" : t === void 0 ? "unknown" : e !== t ? n ? "cant_run" : r ? "held" : "behind" : e === Hr ? "kill_switch" : n ? "cant_run" : "latest";
}
function Odt(e) {
  return e === void 0 ? "none" : z$(e) ? "invalid" : rwe.find(t => t === String(e.percent)) ?? "other";
}
function Ldt(e, t) {
  const n = e === void 0 ? Number.NaN : Date.parse(e);
  return Number.isNaN(n) ? "unknown" : swe.find(([r]) => t - n < r)?.[1] ?? "ge_7d";
}
function Udt({
  state: e,
  moduleAge: t,
  rolloutPercent: n,
  ...r
}) {
  return {
    state: e,
    module_age: t,
    rollout_percent: n,
    ...Kf(r)
  };
}
function ewe({
  kind: e,
  reason: t,
  rolloutPercent: n,
  ...r
}) {
  return {
    kind: e,
    ...Kf(r),
    reason: t,
    rollout_percent: n
  };
}
function xdt({
  kind: e,
  class: t,
  phase: n,
  channel: r
}) {
  return {
    kind: e,
    class: t,
    phase: n,
    module_channel: Ih(r)
  };
}
function twe(e, t) {
  const n = [[nwe(t), "<root>"]],
    r = Cdt.homedir();
  r.length > 1 && n.push([nwe(r), "~"]);
  const s = a => n.reduce((o, [l, d]) => o.replace(l, d), a),
    i = new Error(s(Ie(e)));
  return e instanceof Error && (i.name = e.name, i.stack = e.stack === void 0 ? void 0 : s(e.stack)), i;
}
function nwe(e) {
  const t = "[\\\\/]+",
    n = e.split(/[\\/]+/).filter(r => r.length > 0).map(r => `(?:${sc(r)}|${sc(encodeURIComponent(r))})`);
  return new RegExp(`${/^[\\/]/.test(e) ? t : ""}${n.join(t)}`, Be ? "g" : "gi");
}
function Fdt({
  kind: e,
  reason: t,
  logLine: n = ""
}) {
  const s = e === "unavailable" && !(t === "channel_not_json" || t === "fetch_not_json") ? n : "",
    i = s.replace(Jf, "").replace(vL, "").replace(TL, ""),
    a = gL.exec(i)?.[1],
    o = /(?<![\w/\\.-])(E[A-Z0-9_]{2,62}): /.exec(i)?.[1] ?? /\bnet::(ERR_[A-Z0-9_]{1,60})\b/.exec(i)?.[1],
    l = /\/generations\/[0-9a-f]{64}\/([\w.-]{1,64})(?=[:\s]|$)/.exec(s)?.[1] ?? /^files: ([\w.-]{1,64}): /.exec(n)?.[1];
  return {
    ...(a === void 0 ? {} : {
      http_status: Number(a)
    }),
    ...(o === void 0 ? {} : {
      system_code: o
    }),
    ...(l === void 0 ? {} : {
      module_file: l
    })
  };
}
function Wdt(e, t) {
  return twe(e.replace(Jf, "<url>"), t).message.replace(vL, "$1<path>$1").replace(TL, "<path>").slice(0, awe);
}
function Bdt(e) {
  return !fL.test(Ie(e).replace(Jf, ""));
}
function hL(e) {
  const t = Ie(e).replace(Jf, ""),
    n = gL.exec(t)?.[1];
  return n !== void 0 ? n === "401" || n === "403" ? "forbidden" : n === "404" ? "not_found" : n === "429" ? "rate_limit" : n.startsWith("5") ? "http_5xx" : "http_other" : /ERR_PROXY_|ERR_TUNNEL_/.test(t) ? "proxy" : /ERR_CERT_|ERR_SSL_|CERT_|certificate|UNABLE_TO_VERIFY_LEAF_SIGNATURE/.test(t) ? "tls" : /ERR_NETWORK_IO_SUSPENDED/.test(t) ? "suspended" : /TIMED_OUT|ETIMEDOUT|no data for \d+s/.test(t) || fL.test(t) ? "timeout" : /ENOENT/.test(t) ? "not_found" : /ERR_NAME_NOT_RESOLVED|ERR_INTERNET_DISCONNECTED|ERR_NETWORK_CHANGED|ERR_CONNECTION_|ERR_ADDRESS_UNREACHABLE|ENOTFOUND|EAI_AGAIN|ECONNREFUSED|ECONNRESET|EHOSTUNREACH|ENETUNREACH/.test(t) || /ERR_CONTENT_LENGTH_MISMATCH|ERR_INCOMPLETE_CHUNKED_ENCODING|ERR_EMPTY_RESPONSE|ECONNABORTED|socket hang up|\baborted\b/.test(t) || /unexpected end of file|Z_DATA_ERROR|\bEPIPE\b|\bEPROTO\b|ERR_HTTP2_|ERR_QUIC_/.test(t) ? "network" : /more than the \d+ (?:bytes )?accepted/.test(t) ? "too_large" : "other";
}