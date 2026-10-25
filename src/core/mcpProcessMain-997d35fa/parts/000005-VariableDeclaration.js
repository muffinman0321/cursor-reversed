var Rc,
  p1,
  g1,
  Tc,
  _1,
  kc,
  m1,
  pt,
  $7,
  F7,
  Ic,
  Zn,
  Qn,
  xi,
  Mi,
  Pc,
  Oc = k({
    "hardcoded-policy.ts"() {
      "use strict";

      h(), ze(), Rc = tS(S7(), 1), p1 = [".local/bin", ".local/share/mise", ".local/share/pnpm", ".nvm", ".volta", ".asdf", ".pyenv", ".rbenv", ".rustup", ".cargo/bin", ".cargo/registry", ".cargo/git"], g1 = ["bin", "sbin", "lib", "opt", "Cellar", "share", "Frameworks", "etc/gitconfig", "etc/openssl@3/cert.pem", "etc/openssl@3/openssl.cnf", "etc/ca-certificates"], Tc = (e, t) => t.flatMap(r => g1.map(n => ({
        platform: e,
        scope: "global",
        path: `${r}/${n}`
      }))), _1 = {
        linux: [".cache/node", ".cache/yarn"],
        darwin: [".cache/node", "Library/Caches/Yarn"]
      }, kc = e => [...p1, ..._1[e]].map(t => ({
        platform: e,
        scope: "home-dir",
        path: t
      })), m1 = [{
        platform: "linux",
        scope: "global",
        path: "/bin"
      }, {
        platform: "linux",
        scope: "global",
        path: "/sbin"
      }, {
        platform: "linux",
        scope: "global",
        path: "/usr/bin"
      }, {
        platform: "linux",
        scope: "global",
        path: "/usr/sbin"
      }, {
        platform: "linux",
        scope: "global",
        path: "/lib"
      }, {
        platform: "linux",
        scope: "global",
        path: "/lib64"
      }, {
        platform: "linux",
        scope: "global",
        path: "/usr/lib"
      }, {
        platform: "linux",
        scope: "global",
        path: "/usr/lib64"
      }, {
        platform: "linux",
        scope: "global",
        path: "/usr/libexec"
      }, {
        platform: "linux",
        scope: "global",
        path: "/usr/share"
      }, {
        platform: "linux",
        scope: "global",
        path: "/etc/ld.so.cache"
      }, {
        platform: "linux",
        scope: "global",
        path: "/etc/ld.so.conf"
      }, {
        platform: "linux",
        scope: "global",
        path: "/etc/ld.so.conf.d"
      }, {
        platform: "linux",
        scope: "global",
        path: "/etc/ssl/certs"
      }, {
        platform: "linux",
        scope: "global",
        path: "/etc/ssl/openssl.cnf"
      }, {
        platform: "linux",
        scope: "global",
        path: "/etc/ssl/cert.pem"
      }, {
        platform: "linux",
        scope: "global",
        path: "/etc/ssl/ca-bundle.pem"
      }, {
        platform: "linux",
        scope: "global",
        path: "/etc/ssl/certs/ca-certificates.crt"
      }, {
        platform: "linux",
        scope: "global",
        path: "/etc/pki/tls/certs"
      }, {
        platform: "linux",
        scope: "global",
        path: "/etc/pki/tls/openssl.cnf"
      }, {
        platform: "linux",
        scope: "global",
        path: "/etc/pki/ca-trust/extracted"
      }, {
        platform: "linux",
        scope: "global",
        path: "/etc/resolv.conf"
      }, {
        platform: "linux",
        scope: "global",
        path: "/etc/hosts"
      }, {
        platform: "linux",
        scope: "global",
        path: "/etc/nsswitch.conf"
      }, {
        platform: "linux",
        scope: "global",
        path: "/etc/gai.conf"
      }, {
        platform: "linux",
        scope: "global",
        path: "/etc/alternatives"
      }, {
        platform: "linux",
        scope: "global",
        path: "/etc/mime.types"
      }, {
        platform: "linux",
        scope: "global",
        path: "/etc/profile"
      }, {
        platform: "linux",
        scope: "global",
        path: "/etc/bash.bashrc"
      }, {
        platform: "linux",
        scope: "global",
        path: "/etc/zsh/zshenv"
      }, {
        platform: "linux",
        scope: "global",
        path: "/etc/zsh/zprofile"
      }, {
        platform: "linux",
        scope: "global",
        path: "/etc/zsh/zshrc"
      }, {
        platform: "linux",
        scope: "global",
        path: "/etc/zsh/zlogin"
      }, {
        platform: "linux",
        scope: "global",
        path: "/etc/gitconfig"
      }, {
        platform: "linux",
        scope: "home",
        path: ".bashrc"
      }, {
        platform: "linux",
        scope: "home",
        path: ".bash_profile"
      }, {
        platform: "linux",
        scope: "home",
        path: ".profile"
      }, {
        platform: "linux",
        scope: "home",
        path: ".zshenv"
      }, {
        platform: "linux",
        scope: "home",
        path: ".zprofile"
      }, {
        platform: "linux",
        scope: "home",
        path: ".zshrc"
      }, {
        platform: "linux",
        scope: "home",
        path: ".zlogin"
      }, {
        platform: "linux",
        scope: "home",
        path: ".gitconfig"
      }, {
        platform: "linux",
        scope: "home",
        path: ".ssh/known_hosts"
      }, {
        platform: "linux",
        scope: "home",
        path: ".config/mise/config.toml"
      }, {
        platform: "linux",
        scope: "home-dir",
        path: ".cache/dotslash"
      }, ...kc("linux"), ...Tc("linux", ["/usr/local", "/home/linuxbrew/.linuxbrew"]), {
        platform: "linux",
        scope: "global",
        path: "/usr/local/go"
      }, {
        platform: "linux",
        scope: "global",
        path: "/nix/store"
      }, {
        platform: "linux",
        scope: "global",
        path: "/nix/var/nix/profiles"
      }, {
        platform: "linux",
        scope: "bundled",
        path: "ripgrep"
      }, {
        platform: "darwin",
        scope: "global",
        path: "/bin"
      }, {
        platform: "darwin",
        scope: "global",
        path: "/usr/bin"
      }, {
        platform: "darwin",
        scope: "global",
        path: "/usr/lib"
      }, {
        platform: "darwin",
        scope: "global",
        path: "/usr/libexec"
      }, {
        platform: "darwin",
        scope: "global",
        path: "/usr/share"
      }, {
        platform: "darwin",
        scope: "global",
        path: "/System/Library"
      }, {
        platform: "darwin",
        scope: "global",
        path: "/System/Cryptexes"
      }, {
        platform: "darwin",
        scope: "global",
        path: "/Library/Apple"
      }, {
        platform: "darwin",
        scope: "global",
        path: "/Library/Developer/CommandLineTools"
      }, {
        platform: "darwin",
        scope: "global",
        path: "/Applications/Xcode.app"
      }, {
        platform: "darwin",
        scope: "global",
        path: "/Library/Preferences/com.apple.dt.Xcode.plist"
      }, {
        platform: "darwin",
        scope: "global",
        path: "/private/etc/ssl/cert.pem"
      }, {
        platform: "darwin",
        scope: "global",
        path: "/private/etc/ssl/certs"
      }, {
        platform: "darwin",
        scope: "global",
        path: "/private/etc/ssl/openssl.cnf"
      }, {
        platform: "darwin",
        scope: "global",
        path: "/private/etc/hosts"
      }, {
        platform: "darwin",
        scope: "global",
        path: "/private/etc/resolv.conf"
      }, {
        platform: "darwin",
        scope: "global",
        path: "/private/etc/apache2/mime.types"
      }, {
        platform: "darwin",
        scope: "global",
        path: "/etc/profile"
      }, {
        platform: "darwin",
        scope: "global",
        path: "/etc/bashrc"
      }, {
        platform: "darwin",
        scope: "global",
        path: "/etc/zshenv"
      }, {
        platform: "darwin",
        scope: "global",
        path: "/etc/zprofile"
      }, {
        platform: "darwin",
        scope: "global",
        path: "/etc/zshrc"
      }, {
        platform: "darwin",
        scope: "global",
        path: "/etc/zlogin"
      }, {
        platform: "darwin",
        scope: "global",
        path: "/etc/gitconfig"
      }, {
        platform: "darwin",
        scope: "home",
        path: ".bashrc"
      }, {
        platform: "darwin",
        scope: "home",
        path: ".bash_profile"
      }, {
        platform: "darwin",
        scope: "home",
        path: ".profile"
      }, {
        platform: "darwin",
        scope: "home",
        path: ".zshenv"
      }, {
        platform: "darwin",
        scope: "home",
        path: ".zprofile"
      }, {
        platform: "darwin",
        scope: "home",
        path: ".zshrc"
      }, {
        platform: "darwin",
        scope: "home",
        path: ".zlogin"
      }, {
        platform: "darwin",
        scope: "home",
        path: ".gitconfig"
      }, {
        platform: "darwin",
        scope: "home",
        path: ".ssh/known_hosts"
      }, {
        platform: "darwin",
        scope: "home",
        path: "Library/Preferences/.GlobalPreferences.plist"
      }, {
        platform: "darwin",
        scope: "home",
        path: ".config/mise/config.toml"
      }, {
        platform: "darwin",
        scope: "home-dir",
        path: "Library/Python"
      }, {
        platform: "darwin",
        scope: "home-dir",
        path: "Library/Caches/dotslash"
      }, ...kc("darwin"), ...Tc("darwin", ["/opt/homebrew", "/usr/local"]), {
        platform: "darwin",
        scope: "global",
        path: "/nix/store"
      }, {
        platform: "darwin",
        scope: "global",
        path: "/nix/var/nix/profiles"
      }, {
        platform: "darwin",
        scope: "bundled",
        path: "ripgrep"
      }, {
        platform: "darwin",
        scope: "global",
        path: "/dev/null"
      }, {
        platform: "darwin",
        scope: "global",
        path: "/dev/zero"
      }, {
        platform: "darwin",
        scope: "global",
        path: "/dev/random"
      }, {
        platform: "darwin",
        scope: "global",
        path: "/dev/urandom"
      }], pt = [{
        type: "workspace",
        pattern: "**/.cursor/*.json"
      }, {
        type: "workspace",
        pattern: "**/.cursor/**/*.json"
      }, {
        type: "workspace",
        pattern: "**/.cursor/.workspace-trusted"
      }, {
        type: "workspace",
        pattern: "!**/.cursor/rules"
      }, {
        type: "workspace",
        pattern: "!**/.cursor/rules/**"
      }, {
        type: "workspace",
        pattern: "!**/.cursor/commands"
      }, {
        type: "workspace",
        pattern: "!**/.cursor/commands/**"
      }, {
        type: "workspace",
        pattern: "!**/.cursor/worktrees"
      }, {
        type: "workspace",
        pattern: "!**/.cursor/worktrees/**"
      }, {
        type: "workspace",
        pattern: "!**/.cursor/skills"
      }, {
        type: "workspace",
        pattern: "!**/.cursor/skills/**"
      }, {
        type: "workspace",
        pattern: "!**/.cursor/agents"
      }, {
        type: "workspace",
        pattern: "!**/.cursor/agents/**"
      }, {
        type: "workspace",
        pattern: "**/.claude/*.json"
      }, {
        type: "workspace",
        pattern: "**/.claude/**/*.json"
      }, {
        type: "workspace",
        pattern: "**/.vscode/**"
      }, {
        type: "workspace",
        pattern: "**/.idea/**"
      }, {
        type: "workspace",
        pattern: "**/.venv/"
      }, {
        type: "workspace",
        pattern: "**/venv/"
      }, {
        type: "workspace",
        pattern: "**/*.code-workspace"
      }, {
        type: "workspace",
        pattern: "**/.cursorignore"
      }, {
        type: "workspace",
        pattern: "**/.workspace-trusted"
      }, {
        type: "workspace",
        pattern: "**/.cursor/**/cli.json"
      }, {
        type: "workspace",
        pattern: "**/.cursor/**/cli-config.json"
      }, {
        type: "workspace",
        pattern: "**/.cursor/**/mcp.json"
      }, {
        type: "workspace",
        pattern: "**/.cursor/**/mcp-approvals.json"
      }, {
        type: "workspace",
        pattern: "**/.cursor/**/permissions.json"
      }, {
        type: "git",
        pattern: "**/.git/hooks/**"
      }, {
        type: "git",
        pattern: "**/.git/config"
      }, {
        type: "git",
        pattern: "**/.git/config.worktree"
      }, {
        type: "git",
        pattern: "**/.git/info/attributes"
      }, {
        type: "git",
        pattern: "**/.git/commondir"
      }, {
        type: "git",
        pattern: "**/.git/worktrees/*/commondir"
      }, {
        type: "worktree",
        pattern: ".git"
      }, {
        type: "absolute",
        pattern: "/etc/ssl/cert.pem"
      }, {
        type: "absolute",
        pattern: "/etc/ssl/ca-bundle.pem"
      }, {
        type: "absolute",
        pattern: "/private/etc/ssl/cert.pem"
      }, {
        type: "absolute",
        pattern: "/etc/ssl/certs/ca-certificates.crt"
      }, {
        type: "absolute",
        pattern: "/etc/pki/tls/certs/ca-bundle.crt"
      }, {
        type: "absolute",
        pattern: "/etc/pki/ca-trust/extracted/pem/tls-ca-bundle.pem"
      }, {
        type: "home",
        pattern: ".cursor/sandbox-policies"
      }], $7 = pt.filter(e => e.type === "git").map(e => e.pattern), F7 = pt.filter(e => e.type === "workspace" && e.pattern.startsWith("!") && !e.pattern.endsWith("/**")).map(e => e.pattern.replace(/^!(\*\*\/)?/, "")), Ic = [], Zn = null, Qn = null, xi = null, Mi = new Map(), Pc = process.platform === "win32" || process.platform === "darwin";
    }
  });
function H7(e) {
  return e !== void 0 ? e : {
    version: 1,
    default: "deny"
  };
}
function Lc(e) {
  return e === void 0 ? !1 : e.default === "allow" || e.allow !== void 0 && e.allow.length > 0;
}
function B7(e) {
  return e === void 0 ? !1 : e.default === "allow";
}
function z7() {
  return {
    version: 1,
    default: "deny"
  };
}
function W7() {
  return {
    version: 1,
    default: "allow"
  };
}
var Cc = k({
  "network-policy-utils.ts"() {
    "use strict";

    h();
  }
});
import { readFile as G7 } from "node:fs/promises";
function K7(e) {
  if (!e) return;
  const t = {
    version: 1
  };
  if ((e.default === "allow" || e.default === "deny") && (t.default = e.default), Array.isArray(e.allow) && e.allow.length > 0 && (t.allow = e.allow.filter(r => typeof r == "string")), Array.isArray(e.deny) && e.deny.length > 0 && (t.deny = e.deny.filter(r => typeof r == "string")), e.logging) {
    const r = {};
    typeof e.logging.decisionLogPath == "string" && (r.decisionLogPath = e.logging.decisionLogPath), e.logging.logFormat === "jsonl" && (r.logFormat = "jsonl"), Object.keys(r).length > 0 && (t.logging = r);
  }
  return t;
}
function v1(e) {
  const t = e.type ?? "workspace_readwrite",
    r = {
      debugOutputDir: e.debugOutputDir,
      captureDenies: e.captureDenies,
      enableSharedBuildCache: e.enableSharedBuildCache
    };
  if (t === "insecure_none") return {
    type: "insecure_none",
    ...r
  };
  let n;
  if (Array.isArray(e.additionalReadonlyPaths)) {
    const o = e.additionalReadonlyPaths;
    n = o.length > 0 ? o : void 0;
  }
  const s = {
    ...r,
    networkAccess: e.networkAccess,
    networkPolicy: K7(e.networkPolicy),
    networkPolicyStrict: e.networkPolicyStrict,
    additionalReadonlyPaths: n,
    readBoundary: e.readBoundary,
    additionalReadPaths: Array.isArray(e.additionalReadPaths) ? e.additionalReadPaths : void 0,
    disableTmpWrite: e.disableTmpWrite
  };
  return t === "workspace_readonly" ? {
    type: "workspace_readonly",
    ...s
  } : {
    type: "workspace_readwrite",
    ...s,
    additionalReadwritePaths: e.additionalReadwritePaths
  };
}
function q7(e) {
  if (typeof e != "object" || e === null) return "Expected an object";
  const t = e;
  if (t.type !== void 0) {
    const i = ["insecure_none", "workspace_readwrite", "workspace_readonly"];
    if (typeof t.type != "string" || !i.includes(t.type)) return `Invalid type: expected one of ${i.join(", ")}`;
  }
  const r = ["networkAccess", "networkPolicyStrict", "disableTmpWrite", "enableSharedBuildCache", "captureDenies"];
  for (const i of r) if (t[i] !== void 0 && typeof t[i] != "boolean") return `Invalid ${i}: expected boolean`;
  const n = ["debugOutputDir"];
  for (const i of n) if (t[i] !== void 0 && typeof t[i] != "string") return `Invalid ${i}: expected string`;
  const s = ["additionalReadwritePaths", "additionalReadonlyPaths", "additionalReadPaths"];
  for (const i of s) if (t[i] !== void 0) {
    if (!Array.isArray(t[i])) return `Invalid ${i}: expected array`;
    if (!t[i].every(a => typeof a == "string")) return `Invalid ${i}: expected array of strings`;
  }
  if (t.readBoundary !== void 0 && t.readBoundary !== "system" && t.readBoundary !== "workspace") return 'Invalid readBoundary: expected "system" or "workspace"';
  if (t.networkPolicy !== void 0) {
    if (typeof t.networkPolicy != "object" || t.networkPolicy === null) return "Invalid networkPolicy: expected object";
    const i = t.networkPolicy;
    if (i.default !== void 0 && i.default !== "allow" && i.default !== "deny") return 'Invalid networkPolicy.default: expected "allow" or "deny"';
    if (i.allow !== void 0 && !Array.isArray(i.allow)) return "Invalid networkPolicy.allow: expected array";
    if (i.deny !== void 0 && !Array.isArray(i.deny)) return "Invalid networkPolicy.deny: expected array";
  }
}
async function j7(e, t) {
  try {
    const r = await G7(e, "utf-8"),
      n = JSON.parse(r),
      s = q7(n);
    if (s) return {
      success: !1,
      error: `Invalid sandbox policy: ${s}`
    };
    let i = v1(n);
    return t && (i = y1(i, t)), {
      success: !0,
      policy: i
    };
  } catch (r) {
    return r instanceof Error ? "code" in r && r.code === "ENOENT" ? {
      success: !1,
      error: "File not found"
    } : r instanceof SyntaxError ? {
      success: !1,
      error: `Invalid JSON: ${r.message}`
    } : {
      success: !1,
      error: r.message
    } : {
      success: !1,
      error: "Unknown error"
    };
  }
}
async function V7(e, t) {
  const r = await j7(e, t);
  if (r.success) return r.policy;
}
function y1(e, t) {
  if (e.type === "insecure_none") return e;
  const r = e.additionalReadonlyPaths?.map(i => ac(i, t)),
    n = e.additionalReadPaths?.map(i => ac(i, t));
  if (e.type === "workspace_readonly") return {
    ...e,
    additionalReadonlyPaths: r,
    additionalReadPaths: n
  };
  const s = e.additionalReadwritePaths?.map(i => ac(i, t));
  return {
    ...e,
    additionalReadonlyPaths: r,
    additionalReadPaths: n,
    additionalReadwritePaths: s
  };
}
var Y7 = k({
  "policy-loader.ts"() {
    "use strict";

    h(), ze();
  }
});
import { stat as X7 } from "node:fs/promises";
import { dirname as J7, join as Z7, resolve as Q7 } from "node:path";
function S1(e) {
  return e.teamAdmin?.type ?? e.perRepo?.type ?? e.perUser?.type ?? "insecure_none";
}
function es(...e) {
  return e.some(t => t === !0);
}
function b1(...e) {
  const t = e.filter(n => n !== void 0);
  if (t.length === 0) return [];
  if (t.some(n => n.length === 0)) return [];
  if (t.length === 1) return sw(t[0]).map(rs);
  let r = new Set(t[0].map(rs));
  for (let n = 1; n < t.length; n++) {
    const s = new Set(t[n].map(rs));
    r = new Set([...r].filter(i => s.has(i)));
  }
  return [...r];
}
function ts(...e) {
  const t = new Set();
  for (const r of e) if (r) for (const n of r) t.add(rs(n));
  return [...t];
}
function ew({
  defaultValue: e,
  rank: t
}) {
  return {
    defaultValue: e,
    merge: (...r) => {
      const n = r.filter(s => s !== void 0);
      return n.length === 0 ? e : n.reduce((s, i) => t[i] < t[s] ? i : s);
    }
  };
}
function tw() {
  return {
    defaultValue: [],
    merge: (...e) => b1(...e)
  };
}
function rw(...e) {
  return T1.merge(...e);
}
function nw(...e) {
  return k1.merge(...e);
}
function rs(e) {
  const t = e.replace(/\\/g, "/").replace(/\/+$/, "");
  return t === "" ? "/" : /^[a-zA-Z]:$/.test(t) ? `${t}/` : t;
}
function sw(e) {
  const t = new Set(),
    r = [];
  for (const n of e) {
    const s = rs(n);
    t.has(s) || (t.add(s), r.push(n));
  }
  return r;
}
function w1(...e) {
  const t = e.filter(c => c !== void 0);
  if (t.length === 0) return;
  let r;
  for (const c of t) if (c.default === "deny") {
    r = "deny";
    break;
  } else c.default === "allow" && r === void 0 && (r = "allow");
  const n = new Set();
  for (const c of t) if (c.deny) for (const l of c.deny) n.add(l);
  const s = new Set();
  for (const c of t) if (c.allow) for (const l of c.allow) s.add(l);
  const i = s.size > 0 ? [...s] : void 0;
  let o;
  for (let c = t.length - 1; c >= 0; c--) if (t[c].logging !== void 0) {
    o = t[c].logging;
    break;
  }
  const a = {
    version: 1
  };
  if (r !== void 0 && (a.default = r), i !== void 0 && (a.allow = i), n.size > 0 && (a.deny = [...n]), o !== void 0 && (a.logging = o), !(a.default === void 0 && (a.allow === void 0 || a.allow.length === 0) && (a.deny === void 0 || a.deny.length === 0) && a.logging === void 0)) return a;
}
function xc(...e) {
  const t = e.filter(n => n !== void 0);
  if (t.length === 0) return;
  const r = {};
  for (const n of t) for (const [s, i] of Object.entries(n)) {
    const o = r[s];
    if (o) {
      const a = new Set(o);
      for (const c of i) a.has(c) && a.delete(c), a.add(c);
      r[s] = [...a];
    } else r[s] = [...i];
  }
  if (Object.keys(r).length !== 0) return r;
}
function Yr(...e) {
  for (let t = e.length - 1; t >= 0; t--) if (e[t] !== void 0) return e[t];
}
async function Xr(e, t, r = {}) {
  if (!t) return {
    policy: {
      type: "insecure_none"
    }
  };
  if (Ri(e)) return Mc(t, {
    workspaceDir: e
  });
  const n = r.stat ?? X7,
    s = r.spawnPromise ?? qp,
    i = await n(Z7(e, ".git")).then(c => c, () => null),
    o = i?.isFile() ?? !1,
    a = i !== null;
  if (S1(t) === "workspace_readwrite") {
    let c = e;
    if (o) {
      const l = await s("git", ["rev-parse", "--git-common-dir"], {
        cwd: e
      }).then(u => Q7(e, u.trim()), () => null);
      if (l) {
        c = J7(l);
        const u = t.perRepo,
          d = u?.ignoreMapping;
        t = {
          ...t,
          perRepo: {
            ...u,
            type: "workspace_readwrite",
            additionalReadwritePaths: [...(u?.additionalReadwritePaths ?? []), l],
            ignoreMapping: d,
            writeProtectionMapping: xc(u?.writeProtectionMapping, I7(e))
          }
        };
      }
    }
    if (a) return Mc(t, {
      workspaceDir: e,
      gitDirParent: c
    });
  }
  return Mc(t, {
    workspaceDir: e
  });
}
function iw(e) {
  const {
      perUser: t,
      perRepo: r,
      teamAdmin: n
    } = e,
    s = [t, r, n].filter(o => o !== void 0);
  if (s.length === 0) return;
  const i = s[0].type;
  for (const o of s) if (o.type !== i) throw new Error(`Cannot merge policies of different types: found "${i}" and "${o.type}". All policies must be of the same type (all workspace_readwrite, all workspace_readonly, or all insecure_none).`);
  return i;
}
function Mc(e, t) {
  const r = iw(e);
  if (r === void 0) return R1(e, t);
  switch (r) {
    case "workspace_readwrite":
      return R1(e, t);
    case "workspace_readonly":
      return ow(e, t);
    case "insecure_none":
      return aw(e, t);
    default:
      {
        const n = r;
        throw new Error(`Unknown policy type: ${r}`);
      }
  }
}
function E1(e, t) {
  const r = t?.debug,
    {
      perUser: n,
      perRepo: s,
      teamAdmin: i
    } = e,
    o = t?.workspaceDir ?? process.cwd(),
    a = L7(o),
    c = {},
    l = [n, s, i],
    u = ["perUser", "perRepo", "teamAdmin", "hardcoded"],
    d = (C, R) => {
      r && (c[C] = u[R] ?? "unknown");
    },
    f = es(n?.disableTmpWrite, s?.disableTmpWrite, i?.disableTmpWrite);
  for (let C = l.length - 1; C >= 0; C--) if (l[C]?.disableTmpWrite === !0) {
    d("disableTmpWrite", C);
    break;
  }
  const p = es(n?.networkPolicyStrict, s?.networkPolicyStrict, i?.networkPolicyStrict, a.networkPolicyStrict);
  a.networkPolicyStrict && d("networkPolicyStrict", 3);
  const g = Yr(n?.readBoundary, s?.readBoundary, i?.readBoundary) ?? "system",
    _ = Yr(n?.additionalReadPaths, s?.additionalReadPaths),
    m = i?.allowUserOverrideReadPaths === !1 ? ts(i.additionalReadPaths) : ts(_, i?.additionalReadPaths),
    v = g === "workspace" ? m : void 0,
    A = ts(n?.additionalReadonlyPaths, s?.additionalReadonlyPaths, i?.additionalReadonlyPaths, a.additionalReadonlyPaths),
    y = A.length > 0 ? A : void 0;
  let b = w1(n?.networkPolicy, s?.networkPolicy, i?.networkPolicy, a.networkPolicy);
  const S = i?.networkPolicy?.allow;
  S !== void 0 && S.length > 0 && b !== void 0 && (b = {
    ...b,
    allow: [...S]
  }, r && (c["networkPolicy.allow"] = "teamAdmin (replace)"));
  const I = H7(b),
    P = Yr(n?.debugOutputDir, s?.debugOutputDir, i?.debugOutputDir),
    M = es(n?.captureDenies, s?.captureDenies, i?.captureDenies),
    F = Yr(n?.enableSharedBuildCache, s?.enableSharedBuildCache, i?.enableSharedBuildCache),
    H = xc(n?.ignoreMapping, s?.ignoreMapping, i?.ignoreMapping, a.ignoreMapping),
    z = t?.gitDirParent ?? o,
    Z = k7(z),
    Q = xc(n?.writeProtectionMapping, s?.writeProtectionMapping, i?.writeProtectionMapping, a.writeProtectionMapping, Z);
  return {
    disableTmpWrite: f || void 0,
    networkPolicyStrict: p,
    readBoundary: g,
    additionalReadPaths: v,
    additionalReadonlyPaths: y,
    networkPolicy: I,
    debugOutputDir: P,
    captureDenies: M || void 0,
    enableSharedBuildCache: F,
    ignoreMapping: H,
    writeProtectionMapping: Q,
    fieldSources: c
  };
}
function A1(e, t) {
  const r = Object.fromEntries(Object.entries(e).filter(([n, s]) => s !== void 0));
  return r.type = t, r;
}
function R1(e, t) {
  const {
      perUser: r,
      perRepo: n,
      teamAdmin: s
    } = e,
    i = t?.debug,
    o = E1(e, t),
    a = [r, n, s],
    c = ["perUser", "perRepo", "teamAdmin", "hardcoded"],
    l = ts(r?.additionalReadwritePaths, n?.additionalReadwritePaths, s?.additionalReadwritePaths),
    u = {
      type: "workspace_readwrite",
      disableTmpWrite: o.disableTmpWrite,
      networkPolicyStrict: o.networkPolicyStrict,
      readBoundary: o.readBoundary,
      additionalReadPaths: o.additionalReadPaths,
      additionalReadwritePaths: l.length > 0 ? l : void 0,
      additionalReadonlyPaths: o.additionalReadonlyPaths,
      networkPolicy: o.networkPolicy,
      debugOutputDir: o.debugOutputDir,
      captureDenies: o.captureDenies,
      enableSharedBuildCache: o.enableSharedBuildCache,
      ignoreMapping: o.ignoreMapping,
      writeProtectionMapping: o.writeProtectionMapping
    },
    d = {
      policy: A1(u, "workspace_readwrite")
    };
  return i && (d.debug = {
    fieldSources: o.fieldSources
  }), d;
}
function ow(e, t) {
  const r = t?.debug,
    n = E1(e, t),
    s = {
      type: "workspace_readonly",
      disableTmpWrite: n.disableTmpWrite,
      networkPolicyStrict: n.networkPolicyStrict,
      readBoundary: n.readBoundary,
      additionalReadPaths: n.additionalReadPaths,
      additionalReadonlyPaths: n.additionalReadonlyPaths,
      networkPolicy: n.networkPolicy,
      debugOutputDir: n.debugOutputDir,
      captureDenies: n.captureDenies,
      enableSharedBuildCache: n.enableSharedBuildCache,
      ignoreMapping: n.ignoreMapping,
      writeProtectionMapping: n.writeProtectionMapping
    },
    i = {
      policy: A1(s, "workspace_readonly")
    };
  return r && (i.debug = {
    fieldSources: n.fieldSources
  }), i;
}
function aw(e, t) {
  const {
      perUser: r,
      perRepo: n,
      teamAdmin: s
    } = e,
    i = t?.debug,
    o = {},
    a = es(r?.allowlistEscalated, n?.allowlistEscalated, s?.allowlistEscalated),
    c = Yr(r?.debugOutputDir, n?.debugOutputDir, s?.debugOutputDir),
    l = es(r?.captureDenies, n?.captureDenies, s?.captureDenies),
    u = Yr(r?.enableSharedBuildCache, n?.enableSharedBuildCache, s?.enableSharedBuildCache),
    f = Object.fromEntries(Object.entries({
      type: "insecure_none",
      allowlistEscalated: a || void 0,
      debugOutputDir: c,
      captureDenies: l || void 0,
      enableSharedBuildCache: u
    }).filter(([g, _]) => _ !== void 0));
  f.type = "insecure_none";
  const p = {
    policy: f
  };
  return i && (p.debug = {
    fieldSources: o
  }), p;
}
var T1,
  k1,
  cw = k({
    "policy-merge.ts"() {
      "use strict";

      h(), ze(), Oc(), Cc(), T1 = ew({
        defaultValue: "system",
        rank: {
          workspace: 0,
          system: 1
        }
      }), k1 = tw();
    }
  }),
  lw = k({
    "abort-reason.ts"() {
      "use strict";

      h();
    }
  });
import "@opentelemetry/api";
var uw,
  I1,
  dw,
  hw = k({
    "browser-bridge.ts"() {
      "use strict";

      h(), uw = Array.from({
        length: 256
      }, (e, t) => t.toString(16).padStart(2, "0")), I1 = new Uint8Array(1024), dw = I1.length;
    }
  });
function Jr(e, t) {
  return {
    symbol: e,
    defaultValue: t
  };
}
function Dc(e) {
  const t = new AbortController();
  if (e.aborted) return t.abort(e.reason), t;
  const r = () => t.abort(e.reason);
  return e.addEventListener("abort", r, {
    once: !0
  }), {
    signal: t.signal,
    abort(n) {
      e.removeEventListener("abort", r), t.abort(n);
    }
  };
}
function Di() {
  return new P1();
}
var P1,
  O1 = k({
    "core.ts"() {
      "use strict";

      h(), P1 = class Dr {
        constructor(t, r, n, s) {
          this.parent = t, this.values = n || new Map(), this.name = s, r ? this.signal = r : t ? this.signal = t.signal : this.signal = new AbortController().signal;
        }
        get canceled() {
          return this.signal.aborted;
        }
        get reason() {
          return this.signal.reason;
        }
        get(t) {
          return this.values.has(t.symbol) ? this.values.get(t.symbol) : this.parent ? this.parent.get(t) : t.defaultValue;
        }
        with(t, r) {
          const n = new Map(this.values);
          return n.set(t.symbol, r), new Dr(this, void 0, n);
        }
        withCancel() {
          const t = Dc(this.signal);
          return [new Dr(this, t.signal), n => t.abort(n)];
        }
        withTimeout(t) {
          const r = Dc(this.signal),
            n = new Dr(this, r.signal),
            s = setTimeout(() => {
              r.abort(new Error("context deadline exceeded"));
            }, t);
          return r.signal.addEventListener("abort", () => {
            clearTimeout(s);
          }, {
            once: !0
          }), n;
        }
        withDeadline(t) {
          const r = t.getTime() - Date.now();
          if (r <= 0) {
            const n = Dc(this.signal);
            return n.abort(new Error("context deadline exceeded")), new Dr(this, n.signal);
          }
          return this.withTimeout(r);
        }
        withTimeoutAndCancel(t) {
          const [r, n] = this.withCancel();
          return [r.withTimeout(t), n];
        }
        withName(t) {
          return new Dr(this, void 0, void 0, t);
        }
        withDetached() {
          return new Dr(this, new AbortController().signal);
        }
        getParent() {
          return this.parent;
        }
        getPath() {
          const t = [];
          let r = this;
          for (; r;) r.name && t.unshift(r.name), r = r.getParent();
          return t;
        }
      };
    }
  });
function fw(e) {
  if (typeof e == "boolean") return e;
  if (typeof process > "u") return !1;
  const t = process.env ?? {};
  if ("NO_COLOR" in t || t.TERM === "dumb") return !1;
  const r = t.FORCE_COLOR;
  return r === "1" || r === "true" ? !0 : r === "0" ? !1 : !!process.stdout?.isTTY;
}
function pw(e) {
  const t = "\x1B[0m",
    r = p => g => e ? `\x1B[${p.join(";")}m${g}${t}` : g,
    n = r([2]),
    s = r([90]),
    i = r([31]),
    o = r([32]),
    a = r([33]),
    c = r([34]),
    l = r([35]),
    u = r([36]),
    d = r([1]),
    f = r([1, 31]);
  return {
    dim: n,
    gray: s,
    red: i,
    green: o,
    yellow: a,
    blue: c,
    magenta: l,
    cyan: u,
    bold: d,
    level: (p, g) => {
      switch (p) {
        case "debug":
          return l(g);
        case "info":
          return c(g);
        case "warn":
          return a(g);
        case "error":
          return f(g);
        default:
          return p;
      }
    }
  };
}
function gw(e) {
  return {
    indent: " ".repeat(e.indent ?? M1),
    maxDepth: e.maxDepth ?? D1,
    maxEntries: e.maxEntries ?? N1,
    maxArrayLength: e.maxArrayLength ?? U1,
    maxStringLength: e.maxStringLength ?? $1,
    includeTimestamp: e.includeTimestamp ?? !0,
    includeContextPath: e.includeContextPath ?? !0,
    inlineSerializer: e.inlineSerializer
  };
}
function _w(e) {
  return e.toISOString().slice(11, 23);
}
function L1(e) {
  return typeof e == "object" && e !== null && "getPath" in e && typeof e.getPath == "function";
}
function Nc(e) {
  return typeof e != "object" || e === null ? !1 : "message" in e || "stack" in e || "name" in e || "cause" in e;
}
function mw(e) {
  return typeof e == "object" && e !== null && e.kind === "summary" && typeof e.summary == "string";
}
function vw(e, t) {
  return e.length <= t ? e : `${e.slice(0, t)}...`;
}
function yw(e, t, r, n) {
  if (!t.inlineSerializer) return e;
  try {
    const s = t.inlineSerializer(e, {
      path: r,
      depth: n
    });
    return s === void 0 ? e : s;
  } catch {
    return e;
  }
}
function Yt(e, t, r, n, s, i) {
  const o = yw(e, t, i, n);
  if (mw(o)) return r.dim(`<${o.summary}>`);
  if (e = o, e === null) return r.gray("null");
  if (e === void 0) return r.gray("undefined");
  if (typeof e == "string") {
    const a = vw(e, t.maxStringLength);
    return r.green(JSON.stringify(a));
  }
  if (typeof e == "number") return r.yellow(String(e));
  if (typeof e == "boolean") return r.magenta(String(e));
  if (typeof e == "bigint") return r.yellow(`${e}n`);
  if (typeof e == "symbol") return r.cyan(e.toString());
  if (typeof e == "function") {
    const a = e.name ? ` ${e.name}` : "";
    return r.dim(`[Function${a}]`);
  }
  if (e instanceof Date) {
    const a = Number.isNaN(e.getTime()) ? "Invalid Date" : e.toISOString();
    return r.green(a);
  }
  if (e instanceof RegExp) return r.cyan(e.toString());
  if (Nc(e)) return C1(e, t, r, n, s, i);
  if (Array.isArray(e)) return x1(e, t, r, n, s, i);
  if (typeof ArrayBuffer < "u" && e instanceof ArrayBuffer) return r.dim(`ArrayBuffer(${e.byteLength})`);
  if (typeof ArrayBuffer < "u" && typeof ArrayBuffer.isView == "function" && ArrayBuffer.isView(e)) {
    const a = e,
      c = a.constructor?.name ?? "TypedArray";
    return r.dim(`${c}(${a.byteLength})`);
  }
  return e instanceof Map ? Sw(e, t, r, n, s, i) : e instanceof Set ? x1(Array.from(e.values()), t, r, n, s, i) : bw(e, t, r, n, s, i);
}
function C1(e, t, r, n, s, i) {
  const o = e;
  if (s.has(o)) return r.dim("[Circular]");
  s.add(o);
  const a = typeof e.name == "string" ? e.name : "Error",
    c = typeof e.message == "string" ? e.message : "",
    l = c ? `${a}: ${c}` : a;
  let u = r.red(l);
  if ("cause" in e && e.cause !== void 0) {
    const d = Yt(e.cause, t, r, n + 1, s, i.concat("cause"));
    u = `${u} ${r.dim("cause=")}${d}`;
  }
  return s.delete(o), u;
}
function x1(e, t, r, n, s, i) {
  if (n >= t.maxDepth) return r.dim(`[Array(${e.length})]`);
  if (s.has(e)) return r.dim("[Circular]");
  if (s.add(e), e.length === 0) {
    const u = r.dim("[]");
    return s.delete(e), u;
  }
  const o = Math.min(e.length, t.maxArrayLength),
    a = e.slice(0, o).map((u, d) => Yt(u, t, r, n + 1, s, i.concat(d)));
  e.length > o && a.push(r.dim(`... ${e.length - o} more`));
  const c = r.dim(", "),
    l = `${r.dim("[")}${a.join(c)}${r.dim("]")}`;
  return s.delete(e), l;
}
function Sw(e, t, r, n, s, i) {
  if (n >= t.maxDepth) return r.dim(`Map(${e.size})`);
  if (s.has(e)) return r.dim("[Circular]");
  s.add(e);
  const o = Array.from(e.entries()),
    a = Math.min(o.length, t.maxEntries),
    c = o.slice(0, a).map(([d, f]) => {
      const p = Yt(d, t, r, n + 1, s, i.concat("<key>")),
        g = Yt(f, t, r, n + 1, s, i.concat(String(d)));
      return `${p} ${r.dim("=>")} ${g}`;
    });
  o.length > a && c.push(r.dim(`... ${o.length - a} more`));
  const l = r.dim(", "),
    u = `${r.dim("Map{")}${c.join(l)}${r.dim("}")}`;
  return s.delete(e), u;
}