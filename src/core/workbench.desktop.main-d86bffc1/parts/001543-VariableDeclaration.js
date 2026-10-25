var Kzd,
  SGv = W({
    "encoding-browser.ts"() {
      "use strict";

      I(), Kzd = {
        utf8: "utf8",
        utf8bom: "utf8bom",
        utf16le: "utf16le",
        utf16be: "utf16be",
        windows1250: "cp1250",
        windows1251: "cp1251",
        windows1252: "cp1252",
        windows1253: "cp1253",
        windows1254: "cp1254",
        windows1255: "cp1255",
        windows1256: "cp1256",
        windows1257: "cp1257",
        windows1258: "cp1258",
        windows874: "cp874",
        cp1125: "cp1125"
      };
    }
  });
function bzi(e) {
  return e.type === "workspace";
}
var kGv = W({
  "environment-template.ts"() {
    "use strict";

    I();
  }
});
function QOn() {
  const e = [],
    t = [];
  let n = !1,
    i,
    r = () => {},
    s = () => {};
  const o = () => {
    const u = new Promise((h, p) => {
      r = h, s = p;
    });
    return u.catch(() => {}), u;
  };
  let a = o();
  function c(u, h) {
    for (; e.length > 0;) {
      const p = e.shift();
      h ? p.reject(h) : p.resolve(u);
    }
  }
  function l(u) {
    t.length = 0, s(u), a = Promise.reject(u), a.catch(() => {});
  }
  return {
    async write(u) {
      if (n) throw i ?? new Ehe("WritableIterable is closed");
      const h = e.shift();
      if (h) {
        if (h.resolve({
          done: !1,
          value: u
        }), e.length > 0) return;
      } else t.push(u);
      const p = t.length + 1;
      for (let g = 0; g < p; g++) await a;
    },
    throw(u) {
      n || (n = !0, i = u, l(u), c({
        done: !0,
        value: void 0
      }, u));
    },
    close() {
      n || (n = !0, t.length = 0, r(), a = Promise.reject(new Ehe("WritableIterable is closed")), a.catch(() => {}), c({
        done: !0,
        value: void 0
      }));
    },
    [Symbol.asyncIterator]() {
      return {
        next() {
          r(), a = o();
          const u = t.shift();
          return u !== void 0 ? Promise.resolve({
            done: !1,
            value: u
          }) : n ? i ? Promise.reject(i) : Promise.resolve({
            done: !0,
            value: void 0
          }) : new Promise((h, p) => {
            e.push({
              resolve: h,
              reject: p
            });
          });
        },
        throw(u) {
          return n = !0, i = u, t.length = 0, l(u), c({
            done: !0,
            value: void 0
          }, u), Promise.resolve({
            done: !0,
            value: void 0
          });
        },
        return() {
          return n = !0, t.length = 0, r(), a = Promise.reject(new Error("Iterator was closed")), a.catch(() => {}), c({
            done: !0,
            value: void 0
          }), Promise.resolve({
            done: !0,
            value: void 0
          });
        }
      };
    }
  };
}
var Ehe,
  Ojt,
  wGv = W({
    "writable-iterable.ts"() {
      "use strict";

      I(), Ehe = class extends Error {
        constructor(e) {
          super(e), this.name = "WriteIterableClosedError";
        }
      }, Ojt = class {
        constructor(e, t) {
          this.writable = e, this.map = t, this.closed = !1;
        }
        async write(e) {
          if (this.closed) throw new Ehe("WritableIterable is closed");
          const t = this.map(e);
          await this.writable.write(t);
        }
        close() {
          this.closed || (this.closed = !0);
        }
      };
    }
  });
function JOn(e) {
  if (e < 1e3) return `${Math.max(0, Math.round(e))}ms`;
  const t = Math.round(e / 1e3);
  if (t < 60) return `${t}s`;
  const n = Math.floor(t / 60),
    i = t % 60;
  return i === 0 ? `${n}m` : `${n}m ${i}s`;
}
function CGv(e) {
  return `${(Math.max(0, e) / 1e3).toFixed(2)}s`;
}
function TGv(e) {
  const t = Math.round(Math.max(0, e) / 10),
    n = 6e3,
    i = Math.floor(t / n),
    r = t - i * n,
    s = Math.floor(r / 100),
    o = r - s * 100,
    a = c => String(c).padStart(2, "0");
  return `${a(i)}:${a(s)}.${a(o)}`;
}
var EGv = W({
  "format-duration.ts"() {
    "use strict";

    I();
  }
});
function Yzd() {
  return globalThis.crypto.randomUUID();
}
var IGv = W({
  "fresh-uuid-browser.ts"() {
    "use strict";

    I();
  }
});
function xGv(e) {
  const t = e.toLowerCase();
  return t === "github.com" || t.endsWith(".github.com");
}
var AGv = W({
  "git-provider-url.ts"() {
    "use strict";

    I();
  }
});
function RGv(e) {
  return e.startsWith(tFn) ? e : MGv(e) ?? e;
}
function eFn(e) {
  const t = e?.trim();
  return t ? RGv(t) : void 0;
}
function MGv(e) {
  if (e.length > eKd) return;
  const t = e.startsWith(tFn) ? [Spo, ypo] : e.startsWith(Zzd) ? [ypo, Spo] : void 0;
  if (t === void 0) return;
  const [n, i] = t,
    r = n.decode(e);
  if (!(r === void 0 || r <= BigInt(0) || r > Jzd || n.encode(r) !== e)) return i.encode(r);
}
function Xzd(e) {
  try {
    return atob(e);
  } catch {
    return;
  }
}
function DGv(e) {
  return Xzd(e.replaceAll("-", "+").replaceAll("_", "/"));
}
function PGv(e) {
  return btoa(e).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
}
function LGv(e) {
  if (e < BigInt(128)) return String.fromCharCode(Number(e));
  for (const [t, n] of bpo) if (e < BigInt(1) << BigInt(n * 8)) {
    let i = String.fromCharCode(t);
    for (let r = n - 1; r >= 0; r -= 1) i += String.fromCharCode(Number(e >> BigInt(r * 8) & BigInt(255)));
    return i;
  }
  throw new RangeError(`database id ${e} exceeds MessagePack uint 64`);
}
function NGv(e) {
  if (e.length === 0) return;
  const t = e.charCodeAt(0);
  if (t < 128) return e.length === 1 ? BigInt(t) : void 0;
  const n = bpo.get(t);
  if (n === void 0 || e.length !== 1 + n) return;
  let i = BigInt(0);
  for (let r = 1; r <= n; r += 1) i = i << BigInt(8) | BigInt(e.charCodeAt(r));
  return i;
}
var tFn,
  Zzd,
  nFn,
  Qzd,
  Jzd,
  eKd,
  bpo,
  ypo,
  Spo,
  OGv = W({
    "github-repository-node-id.ts"() {
      "use strict";

      I(), tFn = "R_", Zzd = "MDEw", nFn = [146, 0], Qzd = /^010:Repository([0-9]+)$/, Jzd = BigInt("0xffffffffffffffff"), eKd = 64, bpo = new Map([[204, 1], [205, 2], [206, 4], [207, 8]]), ypo = {
        decode: e => {
          const t = Xzd(e),
            n = t === void 0 ? null : Qzd.exec(t);
          return n === null ? void 0 : BigInt(n[1]);
        },
        encode: e => btoa(`010:Repository${e}`)
      }, Spo = {
        decode: e => {
          const t = DGv(e.slice(tFn.length));
          if (!(t === void 0 || t.charCodeAt(0) !== nFn[0] || t.charCodeAt(1) !== nFn[1])) return NGv(t.slice(nFn.length));
        },
        encode: e => {
          const t = String.fromCharCode(...nFn) + LGv(e);
          return `${tFn}${PGv(t)}`;
        }
      };
    }
  });
function tKd(e, t) {
  const n = Number(e),
    i = t ? Number(t) : n;
  if (!(!Number.isSafeInteger(n) || !Number.isSafeInteger(i) || n <= 0 || i <= 0)) return {
    line: Math.min(n, i),
    endLine: Math.max(n, i)
  };
}
function iFn(e) {
  return e.trim();
}
function kpo(e) {
  const t = iFn(e);
  if (!t || /[\s`]/.test(t)) return !1;
  const n = aKd.exec(t)?.[1];
  if (n === void 0 || !Cpo.has(`${n.toLowerCase()}:`)) return !1;
  try {
    const i = new URL(t);
    return Cpo.has(i.protocol.toLowerCase());
  } catch {
    return !1;
  }
}
function Htt(e) {
  const t = iFn(e);
  if (!t || /[\s`]/.test(t) || kpo(t)) return;
  let n = t,
    i,
    r;
  const s = iKd.exec(t);
  if (s) {
    const c = t.lastIndexOf("#");
    n = t.slice(0, c);
    const l = tKd(s[1] ?? "", s[2]);
    l && (i = l.line, r = l.endLine);
  } else {
    const c = rKd.exec(t);
    if (c) {
      n = t.slice(0, c.index);
      const l = tKd(c[1] ?? "", c[2]);
      l && (i = l.line, r = l.endLine);
    }
  }
  if (!n) return;
  if (oKd.test(n)) return {
    path: n,
    line: i,
    endLine: r
  };
  if (wpo.test(n)) return {
    path: n,
    line: i,
    endLine: r
  };
  if (!sKd.test(n)) return;
  const o = Math.max(n.lastIndexOf("/"), n.lastIndexOf("\\"));
  if (o === -1) return;
  const a = n.slice(o + 1);
  if (wpo.test(a)) return {
    path: n,
    line: i,
    endLine: r
  };
}
function nKd(e) {
  if (e.line !== void 0) return {
    startLine: e.line,
    endLine: e.endLine ?? e.line
  };
}
function FGv(e) {
  const t = nKd(e);
  return t === void 0 ? e.path : t.endLine !== t.startLine ? `${e.path}#L${t.startLine}-${t.endLine}` : `${e.path}#L${t.startLine}`;
}
var wpo,
  iKd,
  rKd,
  sKd,
  oKd,
  aKd,
  Cpo,
  BGv = W({
    "inline-code-file-path.ts"() {
      "use strict";

      I(), wpo = /^(?!\d+(?:\.\d+)+$)(?:\.[A-Za-z0-9_+[\]-]+|[A-Za-z0-9_+[\]-]+(?:\.[A-Za-z0-9_+[\]-]+)+)$/, iKd = /#L?(\d+)(?:\s*-\s*L?(\d+))?$/i, rKd = /:(\d+)(?::\d+|\s*-\s*(\d+))?$/, sKd = /^(?:[^\\/\s]+[\\/])+[^\\/\s]+$/, oKd = /^(?:mdc:|\.{1,2}\/|~\/|\/|[A-Za-z]:\\)/, aKd = /^([a-z][a-z0-9+.-]*):/i, Cpo = new Set(["http:", "https:", "mailto:", "file:", "vscode:", "vscode-insiders:", "tel:", "ftp:", "ftps:", "ssh:", "git:", "github:", "gitlab:", "bitbucket:", "slack:", "teams:"]);
    }
  });
function Tpo(e) {
  let t = e.length;
  for (; t > 0 && e.charCodeAt(t - 1) === 47;) t--;
  const n = e.slice(0, t).replace(/\.git$/i, "");
  return !n || n === "/" ? "" : n.startsWith("/") ? n : `/${n}`;
}
function cKd(e) {
  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(e)) return e;
  const n = `https://${e}`;
  try {
    return new URL(n), n;
  } catch {
    const i = e.match(/^([^@/\s]+@)?([^:/\s]+):(.+)$/);
    if (i) {
      const r = i[1] ?? "",
        s = i[2],
        o = i[3];
      return `ssh://${r}${s}/${o}`;
    }
    return n;
  }
}
function lKd(e, t) {
  const n = Tpo(t);
  return n ? `${e}${n}`.toLowerCase() : "";
}
function a0(e) {
  const t = rFn.get(e);
  if (t !== void 0) return t;
  const n = UGv(e);
  return rFn.size >= mKd && rFn.clear(), rFn.set(e, n), n;
}
function UGv(e) {
  const t = e.trim();
  if (!t) return "";
  try {
    const n = cKd(t),
      i = new URL(n);
    return lKd(i.hostname, i.pathname);
  } catch {
    const n = t.replace(/^(?:https?|ssh|git):\/\//i, ""),
      i = n.indexOf("/"),
      r = i === -1 ? n : n.slice(0, i),
      s = i === -1 ? "" : n.slice(i),
      o = r.includes("@") ? r.slice(r.lastIndexOf("@") + 1) : r;
    return lKd(o, s);
  }
}
function Doe(e) {
  const t = e.trim();
  if (!t) return "";
  try {
    const n = new URL(cKd(t)),
      i = n.protocol === "http:" || n.protocol === "https:" ? n.protocol : "https:",
      r = n.host.toLowerCase(),
      s = Tpo(n.pathname);
    return s ? `${i}//${r}${s}` : "";
  } catch {
    const n = a0(t);
    return n ? `https://${n}` : "";
  }
}
function uKd(e) {
  return /^origin(-[a-z0-9]+)?\.cursor\.com$/i.test(e);
}
function dKd(e) {
  let t = e.trim();
  if (t !== "") {
    t.startsWith("git@") ? t = `https://${t.slice(4).replace(":", "/")}` : /^[a-z][a-z0-9+.-]*:\/\//i.test(t) && !/^https?:\/\//i.test(t) ? t = t.replace(/^[a-z][a-z0-9+.-]*:\/\//i, "https://") : /^https?:\/\//i.test(t) || (t = `https://${t}`);
    try {
      return new URL(t);
    } catch {
      return;
    }
  }
}
function hKd(e) {
  if (e === void 0) return;
  if ($jt.has(e)) return $jt.get(e);
  const t = $Gv(e);
  return $jt.size >= gKd && $jt.clear(), $jt.set(e, t), t;
}
function $Gv(e) {
  const t = e ? dKd(e) : void 0;
  if (t === void 0 || !uKd(t.hostname)) return;
  const n = Tpo(t.pathname).split("/").filter(Boolean),
    i = n.length === 3 && n[0]?.toLowerCase() === "git",
    r = n.length === 2 && n[0]?.toLowerCase() !== "git";
  if (!i && !r) return;
  const s = i ? n[1] : n[0],
    o = i ? n[2] : n[1];
  if (!(!s || !o)) return Object.freeze({
    hostname: t.hostname,
    owner: s,
    name: o
  });
}
function ICt(e) {
  const t = hKd(e);
  return t === void 0 ? void 0 : {
    owner: t.owner,
    name: t.name
  };
}
function pKd({
  owner: e,
  name: t
}) {
  return `/git/${e}/${t}`;
}
function Epo(e) {
  const t = hKd(e);
  if (t !== void 0) return `${t.hostname}/git/${t.owner}/${t.name}`.toLowerCase();
}
function BM(e) {
  return Epo(e) ?? a0(e);
}
function Fjt(e) {
  return BM(e);
}
function Bjt(e) {
  const t = new Set();
  for (const n of e) {
    const i = Fjt(n);
    i.length > 0 && t.add(i);
  }
  return t;
}
function Ujt(e) {
  return ICt(e) !== void 0;
}
function Ipo(e) {
  if (e === void 0 || e.trim() === "") return;
  const t = dKd(e);
  if (t === void 0) return "other";
  const n = t.hostname.toLowerCase();
  if (uKd(n)) return "origin";
  switch (n) {
    case "github.com":
      return "github";
    case "gitlab.com":
      return "gitlab";
    case "bitbucket.org":
      return "bitbucket";
    default:
      return "other";
  }
}
function HGv(e) {
  return e.startsWith("github.com/");
}
function WGv(e) {
  return Ujt(e);
}
function GGv(e) {
  const {
      allowOriginRepos: t,
      selectedTargetRepoUrls: n
    } = e,
    i = Bjt(n),
    r = e.cloudProjectRepoKeys !== void 0 ? e.cloudProjectRepoKeys : Bjt(e.cloudProjectRepoUrls);
  if (t && [...i].find(WGv)) return {
    status: "available"
  };
  for (const o of i) if (r.has(o)) return {
    status: "available"
  };
  const s = [...i].find(HGv);
  return s ? r.size === 0 ? {
    status: "needs_github_connect",
    repoUrl: s
  } : {
    status: "repo_not_accessible",
    repoUrl: s
  } : {
    status: "no_repo"
  };
}
var rFn,
  mKd,
  xpo,
  jGv,
  $jt,
  gKd,
  fKd,
  vKd,
  VGv,
  yzi = W({
    "repo-url.ts"() {
      "use strict";

      I(), Sc(), rFn = new Map(), mKd = 2048, xpo = IQg("prod").gitHost, jGv = new Map([...z9t, ["www.cursor.com", xpo]]), $jt = new Map(), gKd = 2048, fKd = "tmp-", vKd = 16, VGv = new RegExp(`^${fKd}[0-9a-f]{${vKd}}$`);
    }
  });
function qGv(e) {
  const t = /^(?:https:\/\/)?(?:[^@/]+@)?github\.com\/([^/]+)\/([^/]+?)(?:\.git)?\/?$/i.exec(e.trim());
  return t ? `${t[1]}/${t[2]}` : void 0;
}
function zGv(e) {
  if (e.switchedFromRepoUrl === void 0) return;
  const t = e.repoUrl?.trim();
  if (t) {
    if (e.forge === "origin") {
      const n = ICt(t);
      return n ? `${n.owner}/${n.name}` : void 0;
    }
    return qGv(t);
  }
}
function KGv(e, t) {
  return e === "origin" ? t !== void 0 ? `origin pr create -R ${t}` : "origin pr create" : t !== void 0 ? `gh pr create -R ${t}` : "gh pr create";
}
function Apo(e) {
  const t = e?.trim();
  if (!t) return "";
  const n = a0(t);
  return n.length > 0 ? n : Doe(t);
}
function YGv(e) {
  if (e.length === 0) return [Mpo, Ppo, "Default to GitHub with `gh pr create` unless repository-specific guidance below says otherwise.", Dpo].join(`
`);
  const t = [Mpo, Ppo, "When creating a new pull request, you MUST use the host/CLI below for each repository.", Dpo];
  for (const n of e) {
    const i = n.forge,
      r = i === "origin",
      s = zGv(n),
      o = KGv(i, s),
      a = Apo(n.repoUrl) || Apo(n.switchedFromRepoUrl) || "this repository",
      c = Apo(n.switchedFromRepoUrl);
    t.push(""), t.push(`Repository: ${a}`), r ? t.push(`- Open new pull requests on Cursor Origin with \`${o}\` (or \`${o} --draft\`). Do not use \`gh pr create\` for this repository.`) : t.push(`- Open new pull requests on GitHub with \`${o}\` (or \`${o} --draft\`). Do not use \`origin pr create\` for this repository.`), t.push(`- Do not use \`gt\` for this repository unless you pass \`${r ? "--origin" : "--github"}\`.`), c.length > 0 && (r ? t.push(`- The local git remote (${c}) is the GitHub side of a mirror; push to that remote as usual, then create the PR on Cursor Origin with \`origin\` after mirror sync.${s ? ` Always pass the repository explicitly (\`${o}\`); do not let \`origin\` infer it from the GitHub remote.` : ""}`) : t.push(`- The local git remote (${c}) is the Cursor Origin side of a mirror; push to that remote as usual, then create the PR on GitHub with \`gh\` after mirror sync.${s ? ` Always pass the repository explicitly (\`${o}\`); do not let \`gh\` infer it from the Origin remote.` : ""}`));
  }
  return t.join(`
`);
}
function _Kd(e) {
  return e.length > 0 && e.every(t => (t.isOriginBacked ?? Ujt(t.remoteUrl)) === !0) ? "origin" : "github";
}
var Rpo,
  Mpo,
  Dpo,
  Ppo,
  XGv = W({
    "local-pr-creation-forge.ts"() {
      "use strict";

      I(), yzi(), Rpo = "cursor://internal/local-pr-creation-forge", Mpo = "Preferred pull request host:", Dpo = "This guidance applies only when opening a new pull request. If a PR already exists for the branch, update that existing PR with the same CLI you would use for that host; do not open a second PR on a different host because the preferred host changed.", Ppo = ["Cursor can open new pull requests on either:", "- GitHub, with the `gh` CLI (`gh pr create`)", "- Cursor Origin (Cursor's own pull-request host \u2014 not the git remote named `origin`), with the `origin` CLI (`origin pr create`)", "Prefer `gh` or `origin` over `gt`. If you use `gt`, you MUST pass `--github` or `--origin` for the intended host."].join(`
`);
    }
  });
function ZGv(e) {
  const t = e.message.case ?? "unknown";
  let n;
  const i = e.message.value;
  switch (e.message.case) {
    case "conversationAction":
      n = i.action?.case;
      break;
    case "execClientMessage":
      n = i.message?.case;
      break;
    case "execClientControlMessage":
      n = i.message?.case;
      break;
    case "kvClientMessage":
      n = i.message?.case;
      break;
    case "interactionResponse":
      n = i.result?.case;
      break;
    case "interactionUpdate":
      {
        const r = i.message?.case;
        if (n = r, r === "partialToolCall" || r === "toolCallCompleted" || r === "toolCallStarted") {
          const s = i.message?.value?.toolCall?.tool?.case;
          s && (n = `${r}:${s}`);
        } else if (r === "toolCallDelta") {
          const s = i.message?.value?.toolCallDelta?.delta?.case;
          s && (n = `${r}:${s}`);
        }
        break;
      }
    case "interactionQuery":
      n = i.query?.case;
      break;
    case "execServerMessage":
      n = i.message?.case;
      break;
    case "execServerControlMessage":
      n = i.message?.case;
      break;
    case "runRequest":
      {
        n = i.action?.action?.case;
        break;
      }
    case "clientHeartbeat":
    case "prewarmRequest":
    case "conversationCheckpointUpdate":
    case "kvServerMessage":
      break;
    case void 0:
      break;
    default:
      break;
  }
  return {
    messageCase: t,
    messageSubCase: n
  };
}
function bKd(e, t) {
  return {
    [Symbol.asyncIterator]() {
      const n = e[Symbol.asyncIterator]();
      return {
        async next() {
          const i = await n.next();
          return i.done || t(i.value), i;
        },
        async return(i) {
          return n.return ? n.return(i) : {
            done: !0,
            value: void 0
          };
        },
        async throw(i) {
          if (n.throw) return n.throw(i);
          throw i;
        }
      };
    }
  };
}
var QGv = W({
  "nal-trace-utils.ts"() {
    "use strict";

    I();
  }
});
function yKd(e) {
  return e.split(/[/\\]/).filter(t => t);
}
function sFn(e, t) {
  const n = yKd(e);
  for (let i = 0; i < n.length - 2; i++) if (n[i] === ".cursor" && n[i + 1] === "projects" && n[i + 3] === t) return {
    workspaceId: n[i + 2],
    remainingPath: n.slice(i + 4)
  };
  return null;
}
function JGv(e) {
  const t = yKd(e);
  for (let n = 0; n < t.length - 1; n++) if (t[n] === ".cursor" && t[n + 1] === "projects") return !0;
  return !1;
}
function Szi(e) {
  const t = sFn(e, "terminals");
  return t !== null && t.remainingPath.length === 0;
}
function SKd(e) {
  return sFn(e, "agent-transcripts") !== null;
}
function kKd(e) {
  const t = sFn(e, "agent-transcripts");
  return t !== null && t.remainingPath.length === 0;
}
function wKd(e) {
  const t = sFn(e, "agent-tools");
  return t !== null && t.remainingPath.length === 1 && t.remainingPath[0].endsWith(".txt");
}
function Wtt(e) {
  const t = sFn(e, "terminals");
  if (!t || t.remainingPath.length !== 1) return null;
  const n = t.remainingPath[0],
    i = /^(\d+)\.txt$/.exec(n);
  if (!i) return null;
  const r = Number.parseInt(i[1], 10);
  return Number.isNaN(r) ? null : {
    id: r
  };
}
var ejv = W({
  "path-matchers.ts"() {
    "use strict";

    I();
  }
});
function CKd(e) {
  const t = e.replace(/\/{2,}/g, "/");
  return t.length > 1 && t.endsWith("/") ? t.slice(0, -1) : t;
}
function tjv(e, t) {
  return e === t ? !1 : e.startsWith(t.endsWith("/") ? t : `${t}/`);
}
function njv(e, t) {
  if (t.platform !== "darwin") return [];
  const n = CKd(e),
    i = n.toLowerCase(),
    r = CKd(t.homeDirectory),
    s = n === "/" ? 1 : n.split("/").length;
  return [...TKd.map(o => `${r}/${o}`), EKd].filter(o => tjv(o.toLowerCase(), i)).map(o => {
    const a = o.split("/").slice(s).join("/");
    return `${n === "/" ? "" : n}/${a}`;
  });
}
var TKd,
  EKd,
  ijv = W({
    "scan-roots.ts"() {
      "use strict";

      I(), TKd = ["Desktop", "Documents", "Downloads", "Music", "Movies", "Pictures", "Library", ".Trash"], EKd = "/Volumes";
    }
  });
function IKd(e) {
  return RKd.test(e);
}
var xKd,
  rjv,
  Lpo,
  AKd,
  sjv,
  ojv,
  RKd,
  ajv = W({
    "project-document.ts"() {
      "use strict";

      I(), Sc(), xKd = "glass_project_notes_document", rjv = 256 * 1024, Lpo = ["gray", "red", "orange", "yellow", "green", "cyan", "blue", "purple", "magenta"], AKd = "gray", sjv = Lpo.filter(e => e !== AKd), ojv = Lpo.map(e => `\`${e}\``).join(", "), RKd = /^[A-Z][A-Z0-9]{0,5}-\d{1,6}$/;
    }
  });
function MKd(e) {
  Ihe(e) ? e() : e.unsubscribe();
}
function cjv(e) {
  try {
    this._nextOverride(e);
  } catch (t) {
    this.destination.error(t);
  }
}
function ljv(e) {
  try {
    this._errorOverride(e);
  } catch (t) {
    this.destination.error(t);
  } finally {
    this.unsubscribe();
  }
}
function ujv() {
  try {
    this._completeOverride();
  } catch (e) {
    this.destination.error(e);
  } finally {
    this.unsubscribe();
  }
}
function djv(e) {
  return new OKd(!e || Ihe(e) ? {
    next: e ?? void 0
  } : e);
}
function Npo(e, t) {
  const {
    onStoppedNotification: n
  } = Fpo;
  n && setTimeout(() => n(e, t));
}
function hjv(e) {
  return e && Ihe(e.unsubscribe) && Ihe(e.add);
}
function bbe({
  destination: e,
  ...t
}) {
  return new Gtt(e, t);
}
function pjv(e, t) {
  return t(e);
}
function oFn(e) {
  setTimeout(() => {
    const {
      onUnhandledError: t
    } = Fpo;
    if (t) t(e);else throw e;
  });
}
function hZ(e) {
  switch (yjv(e)) {
    case pZ.Own:
      return e;
    case pZ.InteropObservable:
      return mjv(e);
    case pZ.ArrayLike:
      return DKd(e);
    case pZ.Promise:
      return gjv(e);
    case pZ.AsyncIterable:
      return PKd(e);
    case pZ.Iterable:
      return fjv(e);
    case pZ.ReadableStreamLike:
      return vjv(e);
  }
}
function mjv(e) {
  return new yF(t => {
    const n = e[Symbol.observable ?? "@@observable"]();
    if (Ihe(n.subscribe)) return n.subscribe(t);
    throw new TypeError("Provided object does not correctly implement Symbol.observable");
  });
}
function DKd(e) {
  return new yF(t => {
    bjv(e, t);
  });
}
function gjv(e) {
  return new yF(t => {
    e.then(n => {
      t.closed || (t.next(n), t.complete());
    }, n => t.error(n)).then(null, oFn);
  });
}
function fjv(e) {
  return new yF(t => {
    for (const n of e) if (t.next(n), t.closed) return;
    t.complete();
  });
}
function PKd(e) {
  return new yF(t => {
    _jv(e, t).catch(n => t.error(n));
  });
}
function vjv(e) {
  return PKd(kjv(e));
}
async function _jv(e, t) {
  for await (const n of e) if (t.next(n), t.closed) return;
  t.complete();
}
function bjv(e, t) {
  const n = e.length;
  for (let i = 0; i < n; i++) {
    if (t.closed) return;
    t.next(e[i]);
  }
  t.complete();
}
function yjv(e) {
  if (e instanceof yF) return pZ.Own;
  if (Tjv(e)) return pZ.InteropObservable;
  if (Ijv(e)) return pZ.ArrayLike;
  if (Cjv(e)) return pZ.Promise;
  if (Sjv(e)) return pZ.AsyncIterable;
  if (Ejv(e)) return pZ.Iterable;
  if (wjv(e)) return pZ.ReadableStreamLike;
  throw new TypeError(`You provided ${e !== null && typeof e == "object" ? "an invalid object" : `'${e}'`} where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.`);
}
function Ihe(e) {
  return typeof e == "function";
}
function Sjv(e) {
  return Symbol.asyncIterator && Ihe(e?.[Symbol.asyncIterator]);
}
async function* kjv(e) {
  const t = e.getReader();
  try {
    for (;;) {
      const {
        value: n,
        done: i
      } = await t.read();
      if (i) return;
      yield n;
    }
  } finally {
    t.releaseLock();
  }
}
function wjv(e) {
  return Ihe(e?.getReader);
}
function Cjv(e) {
  return Ihe(e?.then);
}
function Tjv(e) {
  return Ihe(e[Symbol.observable ?? "@@observable"]);
}
function Ejv(e) {
  return Ihe(e?.[Symbol.iterator]);
}
function Ijv(e) {
  return e && typeof e.length == "number" && !Ihe(e);
}
function LKd(e) {
  return Opo("E", void 0, e);
}
function NKd(e) {
  return Opo("N", e, void 0);
}
function Opo(e, t, n) {
  return {
    kind: e,
    value: t,
    error: n
  };
}
var kzi,
  Hjt,
  Gtt,
  Fpo,
  OKd,
  yF,
  pZ,
  Bpo,
  Z5 = W({
    "Observable.js"() {
      I(), kzi = class extends Error {
        errors;
        constructor(e) {
          super(e ? `${e.length} errors occurred during unsubscription:
${e.map((t, n) => `${n + 1}) ${t.toString()}`).join(`
  `)}` : ""), this.errors = e, this.name = "UnsubscriptionError";
        }
      }, Hjt = class WXm {
        initialTeardown;
        static EMPTY = (() => {
          const t = new WXm();
          return t.closed = !0, t;
        })();
        closed = !1;
        _finalizers = null;
        constructor(t) {
          this.initialTeardown = t;
        }
        unsubscribe() {
          let t;
          if (!this.closed) {
            this.closed = !0;
            const {
              initialTeardown: n
            } = this;
            if (Ihe(n)) try {
              n();
            } catch (r) {
              t = r instanceof kzi ? r.errors : [r];
            }
            const {
              _finalizers: i
            } = this;
            if (i) {
              this._finalizers = null;
              for (const r of i) try {
                MKd(r);
              } catch (s) {
                t = t ?? [], s instanceof kzi ? t.push(...s.errors) : t.push(s);
              }
            }
            if (t) throw new kzi(t);
          }
        }
        add(t) {
          t && t !== this && (this.closed ? MKd(t) : (t && "add" in t && t.add(() => {
            this.remove(t);
          }), this._finalizers ??= new Set(), this._finalizers.add(t)));
        }
        remove(t) {
          this._finalizers?.delete(t);
        }
      }, typeof Symbol.dispose == "symbol" && (Hjt.prototype[Symbol.dispose] = Hjt.prototype.unsubscribe), Gtt = class GXm extends Hjt {
        isStopped = !1;
        destination;
        _nextOverride = null;
        _errorOverride = null;
        _completeOverride = null;
        _onFinalize = null;
        constructor(t, n) {
          super(), this.destination = t instanceof GXm ? t : djv(t), this._nextOverride = n?.next ?? null, this._errorOverride = n?.error ?? null, this._completeOverride = n?.complete ?? null, this._onFinalize = n?.finalize ?? null, this._next = this._nextOverride ? cjv : this._next, this._error = this._errorOverride ? ljv : this._error, this._complete = this._completeOverride ? ujv : this._complete, hjv(t) && t.add(this);
        }
        next(t) {
          this.isStopped ? Npo(NKd(t), this) : this._next(t);
        }
        error(t) {
          this.isStopped ? Npo(LKd(t), this) : (this.isStopped = !0, this._error(t));
        }
        complete() {
          this.isStopped ? Npo(Bpo, this) : (this.isStopped = !0, this._complete());
        }
        unsubscribe() {
          this.closed || (this.isStopped = !0, super.unsubscribe(), this._onFinalize?.());
        }
        _next(t) {
          this.destination.next(t);
        }
        _error(t) {
          try {
            this.destination.error(t);
          } finally {
            this.unsubscribe();
          }
        }
        _complete() {
          try {
            this.destination.complete();
          } finally {
            this.unsubscribe();
          }
        }
      }, Fpo = {
        onUnhandledError: null,
        onStoppedNotification: null
      }, OKd = class {
        partialObserver;
        constructor(e) {
          this.partialObserver = e;
        }
        next(e) {
          const {
            partialObserver: t
          } = this;
          if (t.next) try {
            t.next(e);
          } catch (n) {
            oFn(n);
          }
        }
        error(e) {
          const {
            partialObserver: t
          } = this;
          if (t.error) try {
            t.error(e);
          } catch (n) {
            oFn(n);
          } else oFn(e);
        }
        complete() {
          const {
            partialObserver: e
          } = this;
          if (e.complete) try {
            e.complete();
          } catch (t) {
            oFn(t);
          }
        }
      }, yF = class {
        constructor(e) {
          e && (this._subscribe = e);
        }
        subscribe(e) {
          const t = e instanceof Gtt ? e : new Gtt(e);
          return t.add(this._trySubscribe(t)), t;
        }
        _trySubscribe(e) {
          try {
            return this._subscribe(e);
          } catch (t) {
            e.error(t);
          }
        }
        forEach(e) {
          return new Promise((t, n) => {
            const i = new Gtt({
              next: r => {
                try {
                  e(r);
                } catch (s) {
                  n(s), i.unsubscribe();
                }
              },
              error: n,
              complete: t
            });
            this.subscribe(i);
          });
        }
        _subscribe(e) {}
        [Symbol.observable ?? "@@observable"]() {
          return this;
        }
        pipe(...e) {
          return e.reduce(pjv, this);
        }
        [Symbol.asyncIterator]() {
          let e,
            t = !1,
            n,
            i = !1;
          const r = [],
            s = [],
            o = c => {
              for (t = !0, n = c; s.length;) {
                const [l, u] = s.shift();
                u(c);
              }
            },
            a = () => {
              for (i = !0; s.length;) {
                const [c] = s.shift();
                c({
                  value: void 0,
                  done: !0
                });
              }
            };
          return {
            next: () => (e || (e = this.subscribe({
              next: c => {
                if (s.length) {
                  const [l] = s.shift();
                  l({
                    value: c,
                    done: !1
                  });
                } else r.push(c);
              },
              error: o,
              complete: a
            })), r.length ? Promise.resolve({
              value: r.shift(),
              done: !1
            }) : i ? Promise.resolve({
              value: void 0,
              done: !0
            }) : t ? Promise.reject(n) : new Promise((c, l) => {
              s.push([c, l]);
            })),
            throw: c => (e?.unsubscribe(), o(c), Promise.reject(c)),
            return: () => (e?.unsubscribe(), a(), Promise.resolve({
              value: void 0,
              done: !0
            })),
            [Symbol.asyncIterator]() {
              return this;
            }
          };
        }
      }, (function (e) {
        e[e.Own = 0] = "Own", e[e.InteropObservable = 1] = "InteropObservable", e[e.ArrayLike = 2] = "ArrayLike", e[e.Promise = 3] = "Promise", e[e.AsyncIterable = 4] = "AsyncIterable", e[e.Iterable = 5] = "Iterable", e[e.ReadableStreamLike = 6] = "ReadableStreamLike";
      })(pZ || (pZ = {})), Bpo = Opo("C", void 0, void 0);
    }
  }),
  Upo,
  FKd = W({
    "Subject.js"() {
      I(), Z5(), Upo = class extends yF {
        _closed = !1;
        get closed() {
          return this._closed;
        }
        _observerCounter = 0;
        currentObservers = new Map();
        observerSnapshot;
        get observers() {
          return this.observerSnapshot ??= Array.from(this.currentObservers.values());
        }
        hasError = !1;
        thrownError = null;
        constructor() {
          super();
        }
        _clearObservers() {
          this.currentObservers.clear(), this.observerSnapshot = void 0;
        }
        next(e) {
          if (!this._closed) {
            const {
                observers: t
              } = this,
              n = t.length;
            for (let i = 0; i < n; i++) t[i].next(e);
          }
        }
        error(e) {
          if (!this._closed) {
            this.hasError = this._closed = !0, this.thrownError = e;
            const {
                observers: t
              } = this,
              n = t.length;
            for (let i = 0; i < n; i++) t[i].error(e);
            this._clearObservers();
          }
        }
        complete() {
          if (!this._closed) {
            this._closed = !0;
            const {
                observers: e
              } = this,
              t = e.length;
            for (let n = 0; n < t; n++) e[n].complete();
            this._clearObservers();
          }
        }
        unsubscribe() {
          this._closed = !0, this._clearObservers();
        }
        get observed() {
          return this.currentObservers.size > 0;
        }
        _subscribe(e) {
          return this._checkFinalizedStatuses(e), this._innerSubscribe(e);
        }
        _innerSubscribe(e) {
          if (this.hasError || this._closed) return Hjt.EMPTY;
          const {
              currentObservers: t
            } = this,
            n = this._observerCounter++;
          return t.set(n, e), this.observerSnapshot = void 0, e.add(() => {
            t.delete(n), this.observerSnapshot = void 0;
          }), e;
        }
        _checkFinalizedStatuses(e) {
          const {
            hasError: t,
            thrownError: n,
            _closed: i
          } = this;
          t ? e.error(n) : i && e.complete();
        }
        asObservable() {
          return new yF(e => this.subscribe(e));
        }
      };
    }
  }),
  $po,
  xjv = W({
    "dateTimestampProvider.js"() {
      I(), $po = {
        now() {
          return ($po.delegate || Date).now();
        },
        delegate: void 0
      };
    }
  }),
  BKd,
  Ajv = W({
    "Action.js"() {
      I(), Z5(), BKd = class extends Hjt {
        constructor(e, t) {
          super();
        }
        schedule(e, t = 0) {
          return this;
        }
      };
    }
  }),
  aFn,
  Rjv = W({
    "intervalProvider.js"() {
      I(), aFn = {
        setInterval(e, t, ...n) {
          const {
            delegate: i
          } = aFn;
          return i?.setInterval ? i.setInterval(e, t, ...n) : setInterval(e, t, ...n);
        },
        clearInterval(e) {
          const {
            delegate: t
          } = aFn;
          return (t?.clearInterval || clearInterval)(e);
        },
        delegate: void 0
      };
    }
  });
function Mjv(e, t) {
  if (e) {
    const n = e.indexOf(t);
    0 <= n && e.splice(n, 1);
  }
}