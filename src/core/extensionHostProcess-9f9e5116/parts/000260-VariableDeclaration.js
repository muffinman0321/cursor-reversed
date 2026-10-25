var pRt = uA(Jge(), 1),
  Sut = [".local/bin", ".local/share/mise", ".local/share/pnpm", ".nvm", ".volta", ".asdf", ".pyenv", ".rbenv", ".rustup", ".cargo/bin", ".cargo/registry", ".cargo/git"],
  yut = ["bin", "sbin", "lib", "opt", "Cellar", "share", "Frameworks", "etc/gitconfig", "etc/openssl@3/cert.pem", "etc/openssl@3/openssl.cnf", "etc/ca-certificates"],
  Xue = (e, n) => n.flatMap(a => yut.map(r => ({
    platform: e,
    scope: "global",
    path: `${a}/${r}`
  }))),
  Cut = {
    linux: [".cache/node", ".cache/yarn"],
    darwin: [".cache/node", "Library/Caches/Yarn"]
  },
  Jue = e => [...Sut, ...Cut[e]].map(n => ({
    platform: e,
    scope: "home-dir",
    path: n
  })),
  Iut = [{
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
  }, ...Jue("linux"), ...Xue("linux", ["/usr/local", "/home/linuxbrew/.linuxbrew"]), {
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
  }, ...Jue("darwin"), ...Xue("darwin", ["/opt/homebrew", "/usr/local"]), {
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
  }];
function Aut(e = process.platform, n = Yue.homedir(), a = {}) {
  const r = [];
  for (const s of Iut) {
    if (s.platform !== e) continue;
    if (s.scope === "global") {
      r.push(s.path);
      continue;
    }
    const o = s.scope === "bundled" ? a[s.path] : jue(n, s.path);
    if (o) try {
      let i;
      switch (s.scope) {
        case "home":
          i = $ue(o).isFile();
          break;
        case "home-dir":
          i = $ue(o).isDirectory();
          break;
        case "bundled":
          i = zue(o).isFile();
          break;
      }
      i && r.push(o);
    } catch {}
  }
  return r;
}
var Xu = [{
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
  }],
  _Rt = Xu.filter(e => e.type === "git").map(e => e.pattern),
  TRt = Xu.filter(e => e.type === "workspace" && e.pattern.startsWith("!") && !e.pattern.endsWith("/**")).map(e => e.pattern.replace(/^!(\*\*\/)?/, ""));
function Nut(...e) {
  const n = {};
  for (const a of e) {
    let r = !1;
    try {
      r = Rut(a) && zue(a).isDirectory();
    } catch {}
    if (r) n[a] || (n[a] = []), n[a].push("**");else {
      const s = a.lastIndexOf("/"),
        o = s > 0 ? a.slice(0, s) : "/",
        i = s >= 0 ? a.slice(s + 1) : a;
      n[o] || (n[o] = []), i ? n[o].push(i, `${i}/**`) : n[o].push("**");
    }
  }
  return n;
}
function Mut(e) {
  const n = Xu.filter(a => a.type === "workspace").map(a => a.pattern);
  return {
    [e]: n
  };
}
function Out(e) {
  const n = Xu.filter(a => a.type === "git").map(a => a.pattern);
  return {
    [e]: n
  };
}
function Put(e) {
  const n = Xu.filter(a => a.type === "worktree").map(a => a.pattern);
  return {
    [e]: n
  };
}
var Que = [];
function but() {
  if (Que.length !== 0) return {
    version: 1,
    deny: [...Que]
  };
}
function Dut(e, n) {
  return n ? e ?? "system" : "system";
}
function Uut(e) {
  const n = but(),
    a = Yue.homedir(),
    r = [];
  for (const s of Xu) switch (s.type) {
    case "workspace":
      break;
    case "git":
      break;
    case "worktree":
      break;
    case "absolute":
      {
        r.push(s.pattern);
        break;
      }
    case "home":
      {
        a.length > 0 && r.push(jue(a, s.pattern));
        break;
      }
    default:
      {
        const o = s.type;
        throw new Error(`Unknown entry type: ${o}`);
      }
  }
  return {
    type: "workspace_readwrite",
    additionalReadonlyPaths: r,
    writeProtectionMapping: Mut(e),
    ...(n && {
      networkPolicy: n
    }),
    networkPolicyStrict: !0
  };
}
var gRt = process.platform === "win32" || process.platform === "darwin";
T();
function wut(e) {
  return e !== void 0 ? e : {
    version: 1,
    default: "deny"
  };
}
function Zue(e) {
  return e === void 0 ? !1 : e.default === "allow" || e.allow !== void 0 && e.allow.length > 0;
}
function Lut() {
  return {
    version: 1,
    default: "deny"
  };
}
function Gut() {
  return {
    version: 1,
    default: "allow"
  };
}
T();
import "node:fs/promises";
T();
import { stat as xut } from "node:fs/promises";
import { dirname as But, join as Fut, resolve as qut } from "node:path";
function Hut(e) {
  return e.teamAdmin?.type ?? e.perRepo?.type ?? e.perUser?.type ?? "insecure_none";
}
function dk(...e) {
  return e.some(n => n === !0);
}
function Vut(...e) {
  const n = e.filter(r => r !== void 0);
  if (n.length === 0) return [];
  if (n.some(r => r.length === 0)) return [];
  if (n.length === 1) return $ut(n[0]).map(uk);
  let a = new Set(n[0].map(uk));
  for (let r = 1; r < n.length; r++) {
    const s = new Set(n[r].map(uk));
    a = new Set([...a].filter(o => s.has(o)));
  }
  return [...a];
}
function DI(...e) {
  const n = new Set();
  for (const a of e) if (a) for (const r of a) n.add(uk(r));
  return [...n];
}
function Wut({
  defaultValue: e,
  rank: n
}) {
  return {
    defaultValue: e,
    merge: (...a) => {
      const r = a.filter(s => s !== void 0);
      return r.length === 0 ? e : r.reduce((s, o) => n[o] < n[s] ? o : s);
    }
  };
}
function Kut() {
  return {
    defaultValue: [],
    merge: (...e) => Vut(...e)
  };
}
var ERt = Wut({
    defaultValue: "system",
    rank: {
      workspace: 0,
      system: 1
    }
  }),
  RRt = Kut();
function uk(e) {
  const n = e.replace(/\\/g, "/").replace(/\/+$/, "");
  return n === "" ? "/" : /^[a-zA-Z]:$/.test(n) ? `${n}/` : n;
}
function $ut(e) {
  const n = new Set(),
    a = [];
  for (const r of e) {
    const s = uk(r);
    n.has(s) || (n.add(s), a.push(r));
  }
  return a;
}
function zut(...e) {
  const n = e.filter(m => m !== void 0);
  if (n.length === 0) return;
  let a;
  for (const m of n) if (m.default === "deny") {
    a = "deny";
    break;
  } else m.default === "allow" && a === void 0 && (a = "allow");
  const r = new Set();
  for (const m of n) if (m.deny) for (const d of m.deny) r.add(d);
  const s = new Set();
  for (const m of n) if (m.allow) for (const d of m.allow) s.add(d);
  const o = s.size > 0 ? [...s] : void 0;
  let i;
  for (let m = n.length - 1; m >= 0; m--) if (n[m].logging !== void 0) {
    i = n[m].logging;
    break;
  }
  const l = {
    version: 1
  };
  if (a !== void 0 && (l.default = a), o !== void 0 && (l.allow = o), r.size > 0 && (l.deny = [...r]), i !== void 0 && (l.logging = i), !(l.default === void 0 && (l.allow === void 0 || l.allow.length === 0) && (l.deny === void 0 || l.deny.length === 0) && l.logging === void 0)) return l;
}
function wx(...e) {
  const n = e.filter(r => r !== void 0);
  if (n.length === 0) return;
  const a = {};
  for (const r of n) for (const [s, o] of Object.entries(r)) {
    const i = a[s];
    if (i) {
      const l = new Set(i);
      for (const m of o) l.has(m) && l.delete(m), l.add(m);
      a[s] = [...l];
    } else a[s] = [...o];
  }
  if (Object.keys(a).length !== 0) return a;
}
function Ju(...e) {
  for (let n = e.length - 1; n >= 0; n--) if (e[n] !== void 0) return e[n];
}
async function pk(e, n, a = {}) {
  if (!n) return {
    policy: {
      type: "insecure_none"
    }
  };
  if (K1(e)) return Lx(n, {
    workspaceDir: e
  });
  const r = a.stat ?? xut,
    s = a.spawnPromise ?? CFe,
    o = await r(Fut(e, ".git")).then(m => m, () => null),
    i = o?.isFile() ?? !1,
    l = o !== null;
  if (Hut(n) === "workspace_readwrite") {
    let m = e;
    if (i) {
      const d = await s("git", ["rev-parse", "--git-common-dir"], {
        cwd: e
      }).then(u => qut(e, u.trim()), () => null);
      if (d) {
        m = But(d);
        const u = n.perRepo,
          p = u?.ignoreMapping;
        n = {
          ...n,
          perRepo: {
            ...u,
            type: "workspace_readwrite",
            additionalReadwritePaths: [...(u?.additionalReadwritePaths ?? []), d],
            ignoreMapping: p,
            writeProtectionMapping: wx(u?.writeProtectionMapping, Put(e))
          }
        };
      }
    }
    if (l) return Lx(n, {
      workspaceDir: e,
      gitDirParent: m
    });
  }
  return Lx(n, {
    workspaceDir: e
  });
}
function Yut(e) {
  const {
      perUser: n,
      perRepo: a,
      teamAdmin: r
    } = e,
    s = [n, a, r].filter(i => i !== void 0);
  if (s.length === 0) return;
  const o = s[0].type;
  for (const i of s) if (i.type !== o) throw new Error(`Cannot merge policies of different types: found "${o}" and "${i.type}". All policies must be of the same type (all workspace_readwrite, all workspace_readonly, or all insecure_none).`);
  return o;
}
function Lx(e, n) {
  const a = Yut(e);
  if (a === void 0) return ape(e, n);
  switch (a) {
    case "workspace_readwrite":
      return ape(e, n);
    case "workspace_readonly":
      return jut(e, n);
    case "insecure_none":
      return Xut(e, n);
    default:
      {
        const r = a;
        throw new Error(`Unknown policy type: ${a}`);
      }
  }
}
function epe(e, n) {
  const a = n?.debug,
    {
      perUser: r,
      perRepo: s,
      teamAdmin: o
    } = e,
    i = n?.workspaceDir ?? process.cwd(),
    l = Uut(i),
    m = {},
    d = [r, s, o],
    u = ["perUser", "perRepo", "teamAdmin", "hardcoded"],
    p = (me, Y) => {
      a && (m[me] = u[Y] ?? "unknown");
    },
    _ = dk(r?.disableTmpWrite, s?.disableTmpWrite, o?.disableTmpWrite);
  for (let me = d.length - 1; me >= 0; me--) if (d[me]?.disableTmpWrite === !0) {
    p("disableTmpWrite", me);
    break;
  }
  const g = dk(r?.networkPolicyStrict, s?.networkPolicyStrict, o?.networkPolicyStrict, l.networkPolicyStrict);
  l.networkPolicyStrict && p("networkPolicyStrict", 3);
  const v = Ju(r?.readBoundary, s?.readBoundary, o?.readBoundary) ?? "system",
    R = Ju(r?.additionalReadPaths, s?.additionalReadPaths),
    E = o?.allowUserOverrideReadPaths === !1 ? DI(o.additionalReadPaths) : DI(R, o?.additionalReadPaths),
    S = v === "workspace" ? E : void 0,
    C = DI(r?.additionalReadonlyPaths, s?.additionalReadonlyPaths, o?.additionalReadonlyPaths, l.additionalReadonlyPaths),
    I = C.length > 0 ? C : void 0;
  let M = zut(r?.networkPolicy, s?.networkPolicy, o?.networkPolicy, l.networkPolicy);
  const N = o?.networkPolicy?.allow;
  N !== void 0 && N.length > 0 && M !== void 0 && (M = {
    ...M,
    allow: [...N]
  }, a && (m["networkPolicy.allow"] = "teamAdmin (replace)"));
  const U = wut(M),
    B = Ju(r?.debugOutputDir, s?.debugOutputDir, o?.debugOutputDir),
    q = dk(r?.captureDenies, s?.captureDenies, o?.captureDenies),
    H = Ju(r?.enableSharedBuildCache, s?.enableSharedBuildCache, o?.enableSharedBuildCache),
    W = wx(r?.ignoreMapping, s?.ignoreMapping, o?.ignoreMapping, l.ignoreMapping),
    ee = n?.gitDirParent ?? i,
    re = Out(ee),
    Se = wx(r?.writeProtectionMapping, s?.writeProtectionMapping, o?.writeProtectionMapping, l.writeProtectionMapping, re);
  return {
    disableTmpWrite: _ || void 0,
    networkPolicyStrict: g,
    readBoundary: v,
    additionalReadPaths: S,
    additionalReadonlyPaths: I,
    networkPolicy: U,
    debugOutputDir: B,
    captureDenies: q || void 0,
    enableSharedBuildCache: H,
    ignoreMapping: W,
    writeProtectionMapping: Se,
    fieldSources: m
  };
}
function npe(e, n) {
  const a = Object.fromEntries(Object.entries(e).filter(([r, s]) => s !== void 0));
  return a.type = n, a;
}
function ape(e, n) {
  const {
      perUser: a,
      perRepo: r,
      teamAdmin: s
    } = e,
    o = n?.debug,
    i = epe(e, n),
    l = [a, r, s],
    m = ["perUser", "perRepo", "teamAdmin", "hardcoded"],
    d = DI(a?.additionalReadwritePaths, r?.additionalReadwritePaths, s?.additionalReadwritePaths),
    u = {
      type: "workspace_readwrite",
      disableTmpWrite: i.disableTmpWrite,
      networkPolicyStrict: i.networkPolicyStrict,
      readBoundary: i.readBoundary,
      additionalReadPaths: i.additionalReadPaths,
      additionalReadwritePaths: d.length > 0 ? d : void 0,
      additionalReadonlyPaths: i.additionalReadonlyPaths,
      networkPolicy: i.networkPolicy,
      debugOutputDir: i.debugOutputDir,
      captureDenies: i.captureDenies,
      enableSharedBuildCache: i.enableSharedBuildCache,
      ignoreMapping: i.ignoreMapping,
      writeProtectionMapping: i.writeProtectionMapping
    },
    p = {
      policy: npe(u, "workspace_readwrite")
    };
  return o && (p.debug = {
    fieldSources: i.fieldSources
  }), p;
}
function jut(e, n) {
  const a = n?.debug,
    r = epe(e, n),
    s = {
      type: "workspace_readonly",
      disableTmpWrite: r.disableTmpWrite,
      networkPolicyStrict: r.networkPolicyStrict,
      readBoundary: r.readBoundary,
      additionalReadPaths: r.additionalReadPaths,
      additionalReadonlyPaths: r.additionalReadonlyPaths,
      networkPolicy: r.networkPolicy,
      debugOutputDir: r.debugOutputDir,
      captureDenies: r.captureDenies,
      enableSharedBuildCache: r.enableSharedBuildCache,
      ignoreMapping: r.ignoreMapping,
      writeProtectionMapping: r.writeProtectionMapping
    },
    o = {
      policy: npe(s, "workspace_readonly")
    };
  return a && (o.debug = {
    fieldSources: r.fieldSources
  }), o;
}
function Xut(e, n) {
  const {
      perUser: a,
      perRepo: r,
      teamAdmin: s
    } = e,
    o = n?.debug,
    i = {},
    l = dk(a?.allowlistEscalated, r?.allowlistEscalated, s?.allowlistEscalated),
    m = Ju(a?.debugOutputDir, r?.debugOutputDir, s?.debugOutputDir),
    d = dk(a?.captureDenies, r?.captureDenies, s?.captureDenies),
    u = Ju(a?.enableSharedBuildCache, r?.enableSharedBuildCache, s?.enableSharedBuildCache),
    _ = Object.fromEntries(Object.entries({
      type: "insecure_none",
      allowlistEscalated: l || void 0,
      debugOutputDir: m,
      captureDenies: d || void 0,
      enableSharedBuildCache: u
    }).filter(([v, R]) => R !== void 0));
  _.type = "insecure_none";
  const g = {
    policy: _
  };
  return o && (g.debug = {
    fieldSources: i
  }), g;
}
T();
import { spawn as Jut } from "node:child_process";
import { accessSync as Qut, constants as Zut } from "node:fs";
T(), _o();
import { execFileSync as ept, spawn as Gx } from "node:child_process";
import * as tpe from "node:fs";
import { realpathSync as npt } from "node:fs";
import * as xx from "node:os";
import * as pc from "node:path";
T();
import { execFile as apt } from "node:child_process";
var tpt = apt,
  rpe = new WeakMap();
function rpt(e, n) {
  rpe.set(e, n);
}
async function spt(e) {
  const n = rpe.get(e);
  return n ? opt(n.pid, n.startTime, n.unrelatedPids) : (console.log("No sandbox metadata found on child process"), []);
}
function spe(e, n, a) {
  return e === n ? "related" : a?.has(e) ? "probably_unrelated" : "maybe_related";
}
function opt(e, n, a) {
  return new Promise(r => {
    try {
      const i = ["show", "--style", "ndjson", "--predicate", 'process=="kernel" AND eventMessage CONTAINS "Sandbox:" AND eventMessage contains "deny"', "--last", Math.ceil((new Date().getTime() - n.getTime()) / 1e3).toString()];
      mu(tpt, "/usr/bin/log", i, (l, m) => {
        if (l) {
          r([{
            raw: l.message
          }]);
          return;
        }
        const d = m.split(/\r?\n/).filter(p => p.trim().length > 0),
          u = [];
        for (const p of d) try {
          const _ = JSON.parse(p),
            g = _?.eventMessage ?? "";
          if (!g || typeof g != "string") continue;
          const v = /^Sandbox:\s+([^(]+)\((\d+)\)\s+([a-zA-Z-]+)\((\d+)\)\s+([^\s]+)\s+(.+)$/.exec(g);
          if (v) {
            const [, E, S, C, I, M, N] = v,
              U = Number(S);
            u.push({
              timestamp: _.timestamp,
              processName: E.trim(),
              pid: U,
              decision: C.toLowerCase(),
              decisionCode: Number(I),
              operation: M,
              target: N,
              duplicateCount: 1,
              raw: g,
              relationship: spe(U, e, a)
            });
            continue;
          }
          const R = /^(\d+) duplicate report for Sandbox: (.+)$/.exec(g);
          if (R) {
            const E = Number(R[1]),
              S = R[2],
              C = /^([^(]+)\((\d+)\)\s+([a-zA-Z-]+)\((\d+)\)\s+([^\s]+)\s+(.+)$/.exec(S);
            if (C) {
              const [, I, M, N, U, B, q] = C,
                H = Number(M);
              u.push({
                timestamp: _.timestamp,
                processName: I.trim(),
                pid: H,
                decision: N.toLowerCase(),
                decisionCode: Number(U),
                operation: B,
                target: q,
                duplicateCount: E,
                raw: g,
                relationship: spe(H, e, a)
              });
            } else u.push({
              timestamp: _.timestamp,
              duplicateCount: E,
              raw: g
            });
            continue;
          }
          u.push({
            timestamp: _.timestamp,
            raw: g
          });
        } catch {}
        r(u);
      });
    } catch (s) {
      r([{
        raw: String(s)
      }]);
    }
  });
}
T();
import * as ipt from "node:crypto";
import * as Qu from "node:fs";
import * as lpt from "node:os";
import * as _k from "node:path";
var mpt = "sandbox-policies",
  cpt = "CURSOR_SANDBOX_POLICY_DIR";
function dpt() {
  const e = process.env[cpt]?.trim();
  return e ? _k.resolve(e) : _k.resolve(_k.join(lpt.homedir(), ".cursor", mpt));
}
var upt = 3600 * 1e3,
  ppt = 900 * 1e3,
  ope = 0;
function _pt(e) {
  let n;
  try {
    n = Qu.readdirSync(e);
  } catch {
    return;
  }
  const a = Date.now();
  for (const r of n) {
    if (!r.startsWith("sandbox-policy-")) continue;
    const s = _k.join(e, r);
    try {
      const o = Qu.statSync(s);
      if (!o.isFile()) continue;
      a - o.mtimeMs > upt && Qu.unlinkSync(s);
    } catch {}
  }
}
function ipe() {
  const e = dpt();
  Qu.mkdirSync(e, {
    recursive: !0,
    mode: 448
  });
  try {
    Qu.chmodSync(e, 448);
  } catch {}
  const n = Date.now();
  return n - ope >= ppt && (ope = n, _pt(e)), e;
}
function lpe(e) {
  const n = ipe(),
    a = ipt.randomBytes(8).toString("hex"),
    r = _k.join(n, `sandbox-policy-${a}`);
  return Qu.writeFileSync(r, e, {
    encoding: "utf-8",
    mode: 384
  }), r;
}
var Tpt = process.platform === "darwin",
  mpe = process.platform === "linux",
  Za = E3("shell-exec:sandbox");
function gpt(e) {
  const n = ipe();
  return !e || e.length === 0 ? [n] : e.includes(n) ? e : [...e, n];
}
var Bx,
  cpe = !0;
function kpt() {
  const e = cpe;
  return typeof e == "function" ? e() : e;
}
function vpt(e) {
  Vue();
  const {
    sandboxBinaryPath: n,
    workspaceReadEnabled: a
  } = e;
  Bx || (Bx = n), a !== void 0 && (cpe = a);
}
function Fx() {
  return Bx;
}
function dpe(e) {
  process.platform === "linux" && Object.assign(e, Hue(e));
}
var kl = null,
  Tk = null,
  ti = null,
  it = null,
  gk = !1,
  kk = null;
function hpt(e) {
  if (e.type === "insecure_none") return;
  const n = e.networkPolicy;
  if (n === void 0 || !Zue(n)) return;
  const a = n.deny !== void 0 && n.deny.length > 0;
  if (!(n.default === "allow" && !a)) return {
    version: 1,
    ...n
  };
}
function fpt(e = process.platform) {
  const n = [],
    a = new Set(),
    r = {};
  try {
    r.ripgrep = Vue();
  } catch {}
  for (const s of Aut(e, xx.homedir(), r)) a.has(s) || (a.add(s), n.push(s));
  return n;
}
function upe(e) {
  return {
    ...e,
    additionalReadonlyPaths: gpt(e.additionalReadonlyPaths)
  };
}
function Ept(e) {
  const n = [],
    a = new Set();
  for (const r of e) {
    let s = r.trim();
    if (!s) continue;
    s === "~" ? s = xx.homedir() : (s.startsWith("~/") || s.startsWith("~\\")) && (s = pc.join(xx.homedir(), s.slice(2))), s = s.replace(/\/\*\*$/, "").replace(/\/\*$/, ""), s = s.replace(/\\\*\*$/, "").replace(/\\\*$/, "");
    const o = pc.basename(s);
    if ((o.includes("*") || o.includes("?")) && (s = pc.dirname(s)), !s || s === ".") continue;
    const i = pc.normalize(s);
    a.has(i) || (a.add(i), n.push(i));
  }
  return n;
}
function ppe(e, n, a) {
  let r;
  e.ignoreMapping && (r = bpt(e.ignoreMapping, n, [], []));
  const s = Ppt(e.additionalReadonlyPaths, e.writeProtectionMapping, n),
    o = Dut(e.readBoundary, a?.workspaceReadEnabled ?? kpt()),
    i = fpt(),
    l = o === "workspace" ? Ept(e.additionalReadPaths ?? []) : [],
    m = [...i],
    d = new Set(i);
  for (const p of l) d.has(p) || (d.add(p), m.push(p));
  const u = {
    cwd: n,
    readBoundary: o,
    hardcodedReadPaths: m,
    additionalReadonlyPaths: s,
    networkAccess: Zue(e.networkPolicy),
    ignoreMapping: r
  };
  return e.type === "workspace_readonly" ? {
    type: e.type,
    ...u
  } : {
    type: e.type,
    ...u,
    additionalReadwritePaths: e.additionalReadwritePaths || [],
    disableTmpWrite: e.disableTmpWrite || !1
  };
}
function Rpt(e) {
  if (!(e.readBoundary !== "workspace" || e.type === "workspace_readwrite" && e.disableTmpWrite || process.platform === "win32")) return hut(e.cwd);
}
function Spt(e, n, a) {
  const r = Eut(e);
  if (a) {
    const s = Ux();
    for (const [o, i] of Object.entries(Ux(e))) n[o] === s[o] && (r[o] = i);
  }
  return r;
}
function qx(e) {
  if (kl !== null) return !!kl;
  try {
    const n = Fx();
    return Za.info(e, `[checkBinaryAvailable] Resolved binary path: ${n}`), n ? (kl = tpe.existsSync(n), kl ? Za.info(e, `[checkBinaryAvailable] Binary path exists: ${kl}`) : (Tk = new Error(`Sandbox binary not found at ${n}`), Za.info(e, `[checkBinaryAvailable] Binary not found at: ${n}`)), !!kl) : (Tk = new Error("Sandbox binary path was not configured"), kl = !1, Za.info(e, "[checkBinaryAvailable] Binary path not set, returning false"), !1);
  } catch (n) {
    return Tk = n, kl = !1, Za.info(e, `[checkBinaryAvailable] Exception checking binary: ${n}`), !1;
  }
}
function _pe(e) {
  if (it !== null) return it;
  const n = e ?? Kr();
  if (Za.info(n, "[isSandboxHelperSupported] Starting sandbox support check..."), !qx(n)) {
    const o = Tk?.message || "Binary check failed";
    return ti = o, Za.info(n, `[isSandboxHelperSupported] Binary not available, returning false. Reason: ${o}`), it = !1, it;
  }
  if (process.platform === "win32") return ti = "Windows sandbox helper only provides network proxy, not filesystem isolation", Za.info(n, "[isSandboxHelperSupported] win32: returning false (proxy-only, no filesystem sandbox)"), it = !1, it;
  if (process.platform === "darwin") return ti = null, Za.info(n, `[isSandboxHelperSupported] ${process.platform} platform, binary available, sandbox supported!`), it = !0, it;
  const {
    binaryPath: a,
    args: r,
    env: s
  } = gpe(n, process.cwd());
  try {
    const o = Date.now();
    mu(ept, a, r, {
      stdio: ["ignore", "ignore", "pipe"],
      timeout: Tpe,
      env: s,
      shell: !1
    });
    const i = Date.now() - o;
    return ti = null, Za.info(n, `[isSandboxHelperSupported] Preflight succeeded in ${i}ms, sandbox supported!`), it = !0, it;
  } catch (o) {
    const i = o;
    return kpe(n, {
      message: i.message,
      status: i.status,
      stderrText: i.stderr?.toString?.() || ""
    });
  }
}
var Tpe = 15e3;
function gpe(e, n) {
  const a = {
      sandbox: ppe(upe({
        type: "workspace_readwrite"
      }), n)
    },
    r = String(Fx());
  Za.info(e, `[sandboxPreflight] Running preflight with binary: ${r}`), Za.info(e, `[sandboxPreflight] CWD: ${n}`);
  const s = {
    ...process.env
  };
  dpe(s);
  const o = lpe(JSON.stringify(a));
  return {
    binaryPath: r,
    args: ["--policy", o, "--preflight-only", "--", "/bin/true"],
    env: s
  };
}
function kpe(e, n) {
  const {
    message: a,
    status: r,
    stderrText: s
  } = n;
  return Za.error(e, `[sandboxPreflight] Preflight failed: ${a}`), Za.error(e, `[sandboxPreflight] Exit status: ${r}`), s && Za.error(e, `[sandboxPreflight] Stderr: ${s}`), r === 2 ? ti = `Linux preflight failed with exit code 2 (unsupported kernel features). stderr: ${s || "none"}` : ti = `Linux preflight failed: ${a || "unknown error"}. Exit status: ${r}. stderr: ${s || "none"}`, it = !1, !1;
}
async function ypt(e) {
  return gk && it !== null ? it : (kk !== null || (kk = Cpt(e).finally(() => {
    kk = null;
  })), kk);
}
async function Cpt(e) {
  const n = e.ctx ?? Kr();
  if (!mpe || !qx(n)) {
    const d = _pe(n);
    return gk = !0, d;
  }
  it !== null && Za.info(n, `[primeSandboxHelperSupport] Re-probing from ${e.workspaceCwd}; the cached verdict (${it}) was measured from a different directory`);
  const a = e.timeoutMs ?? Tpe,
    {
      binaryPath: r,
      args: s,
      env: o
    } = gpe(n, e.workspaceCwd),
    i = Date.now(),
    l = await Ipt({
      binaryPath: r,
      args: s,
      env: o,
      timeoutMs: a
    }),
    m = Date.now() - i;
  if (l.kind === "timeout") return ti = `Linux preflight rooted at ${e.workspaceCwd} did not finish within ${a}ms (sandbox setup for this workspace is slower than the terminal tool will wait). stderr: ${l.stderrText || "none"}`, Za.error(n, `[primeSandboxHelperSupport] Preflight timed out after ${a}ms, treating sandbox as unsupported`), it = !1, gk = !0, !1;
  if (l.kind === "failed") {
    const d = kpe(n, {
      message: l.message,
      status: l.status,
      stderrText: l.stderrText
    });
    return gk = !0, d;
  }
  return ti = null, Za.info(n, `[primeSandboxHelperSupport] Preflight rooted at ${e.workspaceCwd} succeeded in ${m}ms, sandbox supported!`), it = !0, gk = !0, !0;
}
function Ipt(e) {
  return new Promise(n => {
    let a;
    try {
      a = mu(Gx, e.binaryPath, e.args, {
        stdio: ["ignore", "ignore", "pipe"],
        env: e.env,
        shell: !1,
        detached: !0,
        windowsHide: !0
      });
    } catch (l) {
      n({
        kind: "failed",
        message: l instanceof Error ? l.message : String(l),
        stderrText: ""
      });
      return;
    }
    let r = "";
    a.stderr?.on("data", l => {
      r += l.toString();
    });
    let s = !1;
    const o = setTimeout(() => {
      s || (s = !0, Apt(a), n({
        kind: "timeout",
        stderrText: r
      }));
    }, e.timeoutMs);
    o.unref?.();
    const i = l => {
      s || (s = !0, clearTimeout(o), n(l));
    };
    a.on("error", l => {
      i({
        kind: "failed",
        message: l.message,
        stderrText: r
      });
    }), a.on("close", (l, m) => {
      if (l === 0) {
        i({
          kind: "ok"
        });
        return;
      }
      i({
        kind: "failed",
        message: `preflight exited with code ${l}${m ? ` (signal ${m})` : ""}`,
        status: l,
        stderrText: r
      });
    });
  });
}
function Apt(e) {
  const n = e.pid;
  if (n !== void 0) try {
    process.kill(-n, "SIGKILL");
  } catch {
    try {
      e.kill("SIGKILL");
    } catch {}
  }
}