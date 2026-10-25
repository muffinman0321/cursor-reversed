function o1k(t, e) {
  const n = t.trim();
  for (const i of e) {
    if (!i1k(i) || !n.startsWith(`${i.canvasesRoot}/`)) continue;
    const [r] = n.slice(i.canvasesRoot.length + 1).split("/");
    if (r !== void 0 && kCi(r)) return {
      storeId: i.storeId,
      canvasId: r.toLowerCase()
    };
  }
}
var pWm,
  mWm,
  fWm,
  a1k = L({
    "cloud-canvas-links.ts"() {
      "use strict";

      E(), yHm(), pWm = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, mWm = /^[0-9A-Za-z][0-9A-Za-z._-]{0,199}$/, fWm = "/cursor/stores/user/canvases/";
    }
  });
function l1k(t) {
  const e = t.replace(/\r\n/g, `
`).split(`
`);
  let n = e.length;
  for (; n > 0 && e[n - 1].trim() === "";) n--;
  if (n === 0) return [];
  let i = n - 1;
  for (; i > 0 && e[i - 1].trim() !== "";) i--;
  if (i === 0) return [];
  const r = e.slice(i, n);
  for (const s of r) if (!/^[ \t]/.test(s) && !gWm.test(s)) return [];
  return r;
}
function c1k(t) {
  const e = [],
    n = new Set();
  for (const i of l1k(t)) {
    const r = vWm.exec(i)?.[1];
    if (r === void 0) continue;
    const s = _Wm.exec(r.trim());
    if (s === null) continue;
    const o = s[1].trim(),
      a = s[2].trim();
    if (a === "") continue;
    const l = a.toLowerCase();
    n.has(l) || (n.add(l), e.push({
      name: o === "" ? void 0 : o,
      email: a
    }));
  }
  return e;
}
function u1k({
  message: t,
  author: e
}) {
  const n = [];
  e !== void 0 && (e.name !== void 0 || e.email !== void 0 || e.avatarUrl !== void 0) && n.push(e);
  const i = e?.email?.trim().toLowerCase(),
    r = e?.name?.trim().toLowerCase();
  let s = e !== void 0 && Oyd(e);
  for (const o of c1k(t)) {
    const a = o.email?.toLowerCase();
    if (!(i !== void 0 && a === i) && !((i === void 0 || a === void 0) && r !== void 0 && o.name?.trim().toLowerCase() === r)) {
      if (Oyd(o)) {
        if (s) continue;
        s = !0;
      }
      n.push({
        name: o.name,
        email: o.email
      });
    }
  }
  return n;
}
var gWm,
  vWm,
  _Wm,
  d1k = L({
    "commit-coauthors.ts"() {
      "use strict";

      E(), _a(), gWm = /^[A-Za-z0-9-]+[ \t]*:/, vWm = /^co-authored-by[ \t]*:[ \t]*(.*)$/i, _Wm = /^(.*?)<([^<>]+)>[ \t]*$/;
    }
  });
function h1k(t) {
  return t.includeTeamDefault ? wWm : KYa;
}
function p1k(t, e) {
  return e.forcedOrigin ? Oes : t === "github" ? Les : t === "origin" ? Oes : e.includeTeamDefault ? VYa : Les;
}
function m1k(t) {
  return t === "team_default" ? null : t;
}
var qYa,
  bWm,
  yWm,
  SWm,
  zYa,
  kWm,
  Les,
  Oes,
  VYa,
  KYa,
  wWm,
  f1k = L({
    "creation-provider-setting.ts"() {
      "use strict";

      E(), qYa = "Creation Provider", bWm = "Choose whether pull requests are created on GitHub or Origin for repositories mirrored between the two", yWm = "Set to Origin for internal dogfooding", SWm = "origin_dogfooding_cursor_creation_provider_override", zYa = {
        github: "GitHub",
        origin: "Origin"
      }, kWm = "Team default", Les = {
        id: "github",
        label: zYa.github
      }, Oes = {
        id: "origin",
        label: zYa.origin
      }, VYa = {
        id: "team_default",
        label: kWm
      }, KYa = [Les, Oes], wWm = [VYa, ...KYa];
    }
  }),
  CWm,
  g1k = L({
    "clock.ts"() {
      "use strict";

      E(), CWm = {
        now: () => Date.now(),
        delay: (t, e) => new Promise(n => {
          if (e?.aborted === !0) {
            n();
            return;
          }
          const i = () => {
              clearTimeout(r), n();
            },
            r = setTimeout(() => {
              e?.removeEventListener("abort", i), n();
            }, t);
          e?.addEventListener("abort", i, {
            once: !0
          });
        })
      };
    }
  }),
  TWm,
  v1k = L({
    "desktop-lease-holder.ts"() {
      "use strict";

      E(), g1k(), TWm = class {
        constructor(t) {
          this.holding = !1, this.detached = !1, this.generation = 0, this.handBacksInFlight = new Set(), this.transport = t.transport, this.ttlMs = t.ttlMs, this.onLost = t.onLost, this.clock = t.clock ?? CWm, this.newLeaseId = t.newLeaseId ?? (() => crypto.randomUUID());
        }
        get isHolding() {
          return this.holding;
        }
        acquire() {
          return this.detached ? Promise.resolve("released") : (this.inFlight ??= this.acquireOnce().finally(() => {
            this.inFlight = void 0;
          }), this.inFlight);
        }
        attach() {
          this.detached = !1;
        }
        detach() {
          this.detached = !0;
          const t = this.holding;
          this.release(), t && this.onLost();
        }
        release() {
          this.generation += 1, this.stopRenewing();
          const t = this.leaseId;
          this.leaseId = void 0, !(!this.holding || t === void 0) && (this.holding = !1, this.handBack(t));
        }
        handBack(t) {
          const e = this.transport.release(t).catch(() => {}).finally(() => this.handBacksInFlight.delete(e));
          this.handBacksInFlight.add(e);
        }
        async awaitHandBacks() {
          const t = new AbortController();
          await Promise.race([Promise.all(this.handBacksInFlight), this.clock.delay(Math.floor(this.ttlMs / 3), t.signal)]), t.abort();
        }
        async acquireOnce() {
          const t = this.generation;
          this.handBacksInFlight.size > 0 && (await this.awaitHandBacks());
          const e = this.leaseId ?? this.newLeaseId();
          let n;
          try {
            n = await this.transport.acquire(e);
          } catch {
            n = void 0, e !== this.leaseId && this.handBack(e);
          }
          return t !== this.generation ? (n === "held" && this.handBack(e), "released") : n === void 0 ? "denied" : n !== "held" ? n === "busy" ? "denied" : "unsupported" : (this.holding || (this.holding = !0, this.leaseId = e, this.renewLoop = new AbortController(), this.renew(this.renewLoop.signal, e, this.clock.now())), "granted");
        }
        stopRenewing() {
          this.renewLoop?.abort(), this.renewLoop = void 0;
        }
        async renew(t, e, n) {
          const i = Math.floor(this.ttlMs / 3);
          let r = n;
          for (; !t.aborted;) {
            if (await this.clock.delay(i, t), t.aborted) return;
            const s = this.transport.acquire(e).catch(() => "unsupported"),
              o = await this.beforeTtlExpires(s, r);
            if ((t.aborted || o === void 0) && (s.then(a => {
              a === "held" && this.leaseId !== e && this.handBack(e);
            }), t.aborted)) return;
            if (o === "held") {
              r = this.clock.now();
              continue;
            }
            if (o === void 0 || o === "busy" || this.clock.now() - r >= this.ttlMs) {
              this.generation += 1, this.stopRenewing(), this.holding = !1, this.leaseId = void 0, o === void 0 && this.handBack(e), this.onLost();
              return;
            }
          }
        }
        async beforeTtlExpires(t, e) {
          const n = new AbortController(),
            i = this.clock.delay(e + this.ttlMs - this.clock.now(), n.signal).then(() => {});
          try {
            return await Promise.race([t, i]);
          } finally {
            n.abort();
          }
        }
      };
    }
  });
function EWm(t) {
  const e = t.toLowerCase();
  return IWm[e] ?? e;
}
var IWm,
  _1k = L({
    "encoding-browser.ts"() {
      "use strict";

      E(), IWm = {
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
function xWm(t, e) {
  switch (t) {
    case "syntax":
      return {
        ok: !1,
        error: {
          kind: t,
          offset: e,
          message: `syntax error at offset ${e}.`
        }
      };
    case "too-deep":
      return {
        ok: !1,
        error: {
          kind: t,
          offset: 0,
          message: "nesting is too deep to parse."
        }
      };
    case "not-object":
      return {
        ok: !1,
        error: {
          kind: t,
          offset: 0,
          message: "must be a JSON object."
        }
      };
  }
}
function b1k(t) {
  let e;
  try {
    e = new AWm(t).parseDocument();
  } catch (n) {
    if (n instanceof cbe) return xWm(n.kind, n.offset);
    throw n;
  }
  return typeof e != "object" || e === null || Array.isArray(e) ? xWm("not-object", 0) : {
    ok: !0,
    value: e
  };
}
function YYa(t) {
  if (t == null) return;
  const e = b1k(t);
  return e.ok ? e.value : void 0;
}
var XYa,
  QYa,
  cbe,
  AWm,
  RWm = L({
    "environment-jsonc.ts"() {
      "use strict";

      E(), XYa = 256, QYa = /-?(?:0|[1-9][0-9]*)(?:\.[0-9]+)?(?:[eE][+-]?[0-9]+)?/y, cbe = class extends Error {
        constructor(t, e) {
          super(t), this.kind = t, this.offset = e;
        }
      }, AWm = class {
        constructor(t) {
          this.text = t, this.position = 0, t.charCodeAt(0) === 65279 && (this.position = 1);
        }
        parseDocument() {
          const t = this.parseValue(0);
          if (this.skipTrivia(), this.position < this.text.length) throw new cbe("syntax", this.position);
          return t;
        }
        skipTrivia() {
          const t = this.text;
          for (; this.position < t.length;) {
            const e = t[this.position];
            if (e === " " || e === "	" || e === `
` || e === "\r") this.position++;else if (e === "/" && t[this.position + 1] === "/") for (this.position += 2; this.position < t.length && t[this.position] !== `
` && t[this.position] !== "\r";) this.position++;else if (e === "/" && t[this.position + 1] === "*") {
              const n = t.indexOf("*/", this.position + 2);
              if (n === -1) throw new cbe("syntax", this.position);
              this.position = n + 2;
            } else return;
          }
        }
        parseValue(t) {
          switch (this.skipTrivia(), this.text[this.position]) {
            case "{":
              return this.parseObject(t + 1);
            case "[":
              return this.parseArray(t + 1);
            case '"':
              return this.parseString();
            case "t":
              return this.parseKeyword("true", !0);
            case "f":
              return this.parseKeyword("false", !1);
            case "n":
              return this.parseKeyword("null", null);
            default:
              return this.parseNumber();
          }
        }
        parseObject(t) {
          if (t > XYa) throw new cbe("too-deep", this.position);
          this.position++;
          const e = {};
          for (;;) {
            if (this.skipTrivia(), this.text[this.position] === "}") return this.position++, e;
            if (this.text[this.position] !== '"') throw new cbe("syntax", this.position);
            const n = this.parseString();
            if (this.skipTrivia(), this.text[this.position] !== ":") throw new cbe("syntax", this.position);
            this.position++;
            const i = this.parseValue(t);
            Object.defineProperty(e, n, {
              value: i,
              writable: !0,
              enumerable: !0,
              configurable: !0
            }), this.skipTrivia();
            const r = this.text[this.position];
            if (r === ",") this.position++;else if (r !== "}") throw new cbe("syntax", this.position);
          }
        }
        parseArray(t) {
          if (t > XYa) throw new cbe("too-deep", this.position);
          this.position++;
          const e = [];
          for (;;) {
            if (this.skipTrivia(), this.text[this.position] === "]") return this.position++, e;
            e.push(this.parseValue(t)), this.skipTrivia();
            const n = this.text[this.position];
            if (n === ",") this.position++;else if (n !== "]") throw new cbe("syntax", this.position);
          }
        }
        parseString() {
          const t = this.position;
          let e = t + 1;
          for (; e < this.text.length;) {
            const n = this.text[e];
            if (n === "\\") e += 2;else {
              if (n === '"') break;
              e++;
            }
          }
          if (e >= this.text.length) throw new cbe("syntax", t);
          this.position = e + 1;
          try {
            return JSON.parse(this.text.slice(t, this.position));
          } catch {
            throw new cbe("syntax", t);
          }
        }
        parseKeyword(t, e) {
          if (!this.text.startsWith(t, this.position)) throw new cbe("syntax", this.position);
          return this.position += t.length, e;
        }
        parseNumber() {
          QYa.lastIndex = this.position;
          const t = QYa.exec(this.text);
          if (t === null) throw new cbe("syntax", this.position);
          return this.position += t[0].length, Number(t[0]);
        }
      };
    }
  });
function y1k(t) {
  return YYa(t) ?? null;
}
function dzt(t) {
  return typeof t == "string" && t.trim().length > 0;
}
function Fes(t) {
  return Array.isArray(t) && t.length > 0;
}
function S1k(t) {
  return t.enable_testing === !1 || t.enable_testing === "false";
}
function Bes(t) {
  return typeof t == "string" && !k1k(t);
}
function k1k(t) {
  const e = y1k(t);
  return e ? !(dzt(e.snapshot) || dzt(e.install) || dzt(e.start) || e.build || dzt(e.image) || Fes(e.terminals) || Fes(e.ports) || Fes(e.repositoryDependencies) || dzt(e.chromeExecutablePath) || dzt(e.user) || e.agentCanUpdateSnapshot === !1 || S1k(e) || dzt(e.egressMode) || Fes(e.egressAllowlist)) : !0;
}
var w1k = L({
  "environment-json-empty.ts"() {
    "use strict";

    E(), RWm();
  }
});
function Ues(t) {
  return t.type === "workspace";
}
var C1k = L({
  "environment-template.ts"() {
    "use strict";

    E();
  }
});
function wCi() {
  const t = [],
    e = [];
  let n = !1,
    i,
    r = () => {},
    s = () => {};
  const o = () => {
    const u = new Promise((d, h) => {
      r = d, s = h;
    });
    return u.catch(() => {}), u;
  };
  let a = o();
  function l(u, d) {
    for (; t.length > 0;) {
      const h = t.shift();
      d ? h.reject(d) : h.resolve(u);
    }
  }
  function c(u) {
    e.length = 0, s(u), a = Promise.reject(u), a.catch(() => {});
  }
  return {
    async write(u) {
      if (n) throw i ?? new mCe("WritableIterable is closed");
      const d = t.shift();
      if (d) {
        if (d.resolve({
          done: !1,
          value: u
        }), t.length > 0) return;
      } else e.push(u);
      const h = e.length + 1;
      for (let p = 0; p < h; p++) await a;
    },
    throw(u) {
      n || (n = !0, i = u, c(u), l({
        done: !0,
        value: void 0
      }, u));
    },
    close() {
      n || (n = !0, e.length = 0, r(), a = Promise.reject(new mCe("WritableIterable is closed")), a.catch(() => {}), l({
        done: !0,
        value: void 0
      }));
    },
    [Symbol.asyncIterator]() {
      return {
        next() {
          r(), a = o();
          const u = e.shift();
          return u !== void 0 ? Promise.resolve({
            done: !1,
            value: u
          }) : n ? i ? Promise.reject(i) : Promise.resolve({
            done: !0,
            value: void 0
          }) : new Promise((d, h) => {
            t.push({
              resolve: d,
              reject: h
            });
          });
        },
        throw(u) {
          return n = !0, i = u, e.length = 0, c(u), l({
            done: !0,
            value: void 0
          }, u), Promise.resolve({
            done: !0,
            value: void 0
          });
        },
        return() {
          return n = !0, e.length = 0, r(), a = Promise.reject(new Error("Iterator was closed")), a.catch(() => {}), l({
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
var mCe,
  NIn,
  T1k = L({
    "writable-iterable.ts"() {
      "use strict";

      E(), mCe = class extends Error {
        constructor(t) {
          super(t), this.name = "WriteIterableClosedError";
        }
      }, NIn = class {
        constructor(t, e) {
          this.writable = t, this.map = e, this.closed = !1;
        }
        async write(t) {
          if (this.closed) throw new mCe("WritableIterable is closed");
          const e = this.map(t);
          await this.writable.write(e);
        }
        close() {
          this.closed || (this.closed = !0);
        }
      };
    }
  });
function E1k(t, e = {}) {
  const {
    alwaysShowSeconds: n = !0,
    wholeSeconds: i = !1
  } = e;
  if (t === void 0) return;
  const r = Number(t);
  if (!Number.isFinite(r) || r < 0) return;
  const s = i ? Math.ceil(r / 1e3) : Math.round(r / 1e3);
  if (r < 1e3) return i ? `${s}s` : `${Math.round(r)}ms`;
  if (s < 60) return i || r >= 1e4 ? `${s}s` : `${(r / 1e3).toFixed(1)}s`;
  if (s < 3600) {
    const c = Math.floor(s / 60),
      u = s % 60;
    return u === 0 ? `${c}m` : `${c}m ${u}s`;
  }
  if (s < 86400) {
    const c = Math.floor(s / 3600),
      u = Math.floor(s % 3600 / 60),
      d = s % 60;
    return n ? u === 0 && d === 0 ? `${c}h` : d === 0 ? `${c}h ${u}m` : u === 0 ? `${c}h ${d}s` : `${c}h ${u}m ${d}s` : u === 0 ? `${c}h` : `${c}h ${u}m`;
  }
  const o = Math.floor(s / 86400),
    a = Math.floor(s % 86400 / 3600),
    l = Math.floor(s % 3600 / 60);
  return n ? a === 0 && l === 0 ? `${o}d` : l === 0 ? `${o}d ${a}h` : a === 0 ? `${o}d ${l}m` : `${o}d ${a}h ${l}m` : a === 0 ? `${o}d` : `${o}d ${a}h`;
}
function CCi(t) {
  if (t < 1e3) return `${Math.max(0, Math.round(t))}ms`;
  const e = Math.round(t / 1e3);
  if (e < 60) return `${e}s`;
  const n = Math.floor(e / 60),
    i = e % 60;
  return i === 0 ? `${n}m` : `${n}m ${i}s`;
}
function I1k(t) {
  return `${(Math.max(0, t) / 1e3).toFixed(2)}s`;
}
function x1k(t) {
  const e = Math.round(Math.max(0, t) / 10),
    n = 6e3,
    i = Math.floor(e / n),
    r = e - i * n,
    s = Math.floor(r / 100),
    o = r - s * 100,
    a = l => String(l).padStart(2, "0");
  return `${a(i)}:${a(s)}.${a(o)}`;
}
var A1k = L({
  "format-duration.ts"() {
    "use strict";

    E();
  }
});
function PWm() {
  return globalThis.crypto.randomUUID();
}
var R1k = L({
  "fresh-uuid-browser.ts"() {
    "use strict";

    E();
  }
});
function jes(t) {
  return t.replace(DWm, "");
}
function MWm(t) {
  let e;
  try {
    e = decodeURIComponent(t);
  } catch {
    return;
  }
  return e.length > 0 && !e.includes("/") ? e : void 0;
}
function $es(t) {
  const e = t.toLowerCase();
  return e === "github.com" || e.endsWith(".github.com");
}
function ZYa(t) {
  return t.toLowerCase().split(".").includes("gitlab");
}
function P1k(t) {
  const e = t.toLowerCase();
  return e === "bitbucket.org" || e === "www.bitbucket.org";
}
function JYa(t) {
  const e = t.toLowerCase();
  return e === "dev.azure.com" || e === "www.dev.azure.com";
}
function M1k(t) {
  const e = t[0],
    n = t[1];
  if (!e || !n) return;
  const i = jes(n);
  if (i) return {
    owner: e,
    repo: i,
    hasSubpath: t.length > 2
  };
}
function D1k(t) {
  const e = t.indexOf("-"),
    n = e !== -1,
    i = n ? t.slice(0, e) : [...t];
  if (i.length < 2 || i.some(s => s.length === 0)) return;
  const r = jes(i[i.length - 1]);
  if (r) return i[i.length - 1] = r, {
    repositorySegments: i,
    hasSpecialRouteSeparator: n
  };
}
function N1k(t) {
  const e = t[0],
    n = t[1];
  if (e === void 0 || n === void 0) return;
  const i = MWm(e),
    r = MWm(n);
  if (i === void 0 || r === void 0 || NWm.has(i.toLowerCase())) return;
  const s = jes(r);
  if (s) return {
    workspace: encodeURIComponent(i),
    repo: encodeURIComponent(s),
    hasSubpath: t.length > 2
  };
}
function L1k(t) {
  const e = t.findIndex(o => o.toLowerCase() === "_git");
  if (e < 1 || e > 2) return;
  const n = t[0],
    i = t[e + 1];
  if (!n || !i) return;
  const r = jes(i);
  if (!r) return;
  const s = e === 2 ? t[1] : r;
  if (s) return {
    organization: n,
    project: s,
    repo: r,
    hasSubpath: t.length > e + 2
  };
}
var DWm,
  NWm,
  O1k = L({
    "git-provider-url.ts"() {
      "use strict";

      E(), DWm = /\.git$/i, NWm = new Set(["account", "dashboard"]);
    }
  });
function eXa(t) {
  return t.length === 40 && /^[0-9a-f]+$/i.test(t);
}
function LWm(t) {
  if (t.length === 0) return !1;
  for (const n of t) {
    const i = n.charCodeAt(0);
    if (i < 32 || i === 127) return !1;
  }
  return t.trim() !== t || t.startsWith("-") || t.startsWith(".") || t.startsWith("/") || t === "HEAD" || t === "@" || t.split("/").some(n => n.startsWith(".") || n.endsWith(".lock") || n.endsWith(".")) ? !1 : OWm.every(n => !n.test(t));
}
var OWm,
  F1k = L({
    "git-ref.ts"() {
      "use strict";

      E(), OWm = [/[\s~^:?*\\]/, /\[/, /\.\./, /@\{/, /\/\//, /\/$/, /\.lock$/, /\.$/];
    }
  });
function B1k(t) {
  return t.startsWith(TCi) ? t : U1k(t) ?? t;
}
function FFe(t) {
  const e = t?.trim();
  return e ? B1k(e) : void 0;
}
function U1k(t) {
  if (t.length > $Wm) return;
  const e = t.startsWith(TCi) ? [iXa, nXa] : t.startsWith(BWm) ? [nXa, iXa] : void 0;
  if (e === void 0) return;
  const [n, i] = e,
    r = n.decode(t);
  if (!(r === void 0 || r <= BigInt(0) || r > jWm || n.encode(r) !== t)) return i.encode(r);
}
function FWm(t) {
  try {
    return atob(t);
  } catch {
    return;
  }
}
function j1k(t) {
  return FWm(t.replaceAll("-", "+").replaceAll("_", "/"));
}
function $1k(t) {
  return btoa(t).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
}
function H1k(t) {
  if (t < BigInt(128)) return String.fromCharCode(Number(t));
  for (const [e, n] of tXa) if (t < BigInt(1) << BigInt(n * 8)) {
    let i = String.fromCharCode(e);
    for (let r = n - 1; r >= 0; r -= 1) i += String.fromCharCode(Number(t >> BigInt(r * 8) & BigInt(255)));
    return i;
  }
  throw new RangeError(`database id ${t} exceeds MessagePack uint 64`);
}
function W1k(t) {
  if (t.length === 0) return;
  const e = t.charCodeAt(0);
  if (e < 128) return t.length === 1 ? BigInt(e) : void 0;
  const n = tXa.get(e);
  if (n === void 0 || t.length !== 1 + n) return;
  let i = BigInt(0);
  for (let r = 1; r <= n; r += 1) i = i << BigInt(8) | BigInt(t.charCodeAt(r));
  return i;
}
var TCi,
  BWm,
  ECi,
  UWm,
  jWm,
  $Wm,
  tXa,
  nXa,
  iXa,
  G1k = L({
    "github-repository-node-id.ts"() {
      "use strict";

      E(), TCi = "R_", BWm = "MDEw", ECi = [146, 0], UWm = /^010:Repository([0-9]+)$/, jWm = BigInt("0xffffffffffffffff"), $Wm = 64, tXa = new Map([[204, 1], [205, 2], [206, 4], [207, 8]]), nXa = {
        decode: t => {
          const e = FWm(t),
            n = e === void 0 ? null : UWm.exec(e);
          return n === null ? void 0 : BigInt(n[1]);
        },
        encode: t => btoa(`010:Repository${t}`)
      }, iXa = {
        decode: t => {
          const e = j1k(t.slice(TCi.length));
          if (!(e === void 0 || e.charCodeAt(0) !== ECi[0] || e.charCodeAt(1) !== ECi[1])) return W1k(e.slice(ECi.length));
        },
        encode: t => {
          const e = String.fromCharCode(...ECi) + H1k(t);
          return `${TCi}${$1k(e)}`;
        }
      };
    }
  });
function HWm(t, e) {
  const n = Number(t),
    i = e ? Number(e) : n;
  if (!(!Number.isSafeInteger(n) || !Number.isSafeInteger(i) || n <= 0 || i <= 0)) return {
    line: Math.min(n, i),
    endLine: Math.max(n, i)
  };
}
function hzt(t) {
  return t.trim();
}
function ICi(t) {
  const e = hzt(t);
  if (!e || /[\s`]/.test(e)) return !1;
  const n = KWm.exec(e)?.[1];
  if (n === void 0 || !sXa.has(`${n.toLowerCase()}:`)) return !1;
  try {
    const i = new URL(e);
    return sXa.has(i.protocol.toLowerCase());
  } catch {
    return !1;
  }
}
function fCe(t) {
  const e = hzt(t);
  if (!e || /[\s`]/.test(e) || ICi(e)) return;
  let n = e,
    i,
    r;
  const s = GWm.exec(e);
  if (s) {
    const l = e.lastIndexOf("#");
    n = e.slice(0, l);
    const c = HWm(s[1] ?? "", s[2]);
    c && (i = c.line, r = c.endLine);
  } else {
    const l = qWm.exec(e);
    if (l) {
      n = e.slice(0, l.index);
      const c = HWm(l[1] ?? "", l[2]);
      c && (i = c.line, r = c.endLine);
    }
  }
  if (!n) return;
  if (VWm.test(n)) return {
    path: n,
    line: i,
    endLine: r
  };
  if (rXa.test(n)) return {
    path: n,
    line: i,
    endLine: r
  };
  if (!zWm.test(n)) return;
  const o = Math.max(n.lastIndexOf("/"), n.lastIndexOf("\\"));
  if (o === -1) return;
  const a = n.slice(o + 1);
  if (rXa.test(a)) return {
    path: n,
    line: i,
    endLine: r
  };
}
function WWm(t) {
  if (t.line !== void 0) return {
    startLine: t.line,
    endLine: t.endLine ?? t.line
  };
}
function q1k(t) {
  const e = WWm(t);
  return e === void 0 ? t.path : e.endLine !== e.startLine ? `${t.path}#L${e.startLine}-${e.endLine}` : `${t.path}#L${e.startLine}`;
}
var rXa,
  GWm,
  qWm,
  zWm,
  VWm,
  KWm,
  sXa,
  z1k = L({
    "inline-code-file-path.ts"() {
      "use strict";

      E(), rXa = /^(?!\d+(?:\.\d+)+$)(?:\.[A-Za-z0-9_+[\]-]+|[A-Za-z0-9_+[\]-]+(?:\.[A-Za-z0-9_+[\]-]+)+)$/, GWm = /#L?(\d+)(?:\s*-\s*L?(\d+))?$/i, qWm = /:(\d+)(?::\d+|\s*-\s*(\d+))?$/, zWm = /^(?:[^\\/\s]+[\\/])+[^\\/\s]+$/, VWm = /^(?:mdc:|\.{1,2}\/|~\/|\/|[A-Za-z]:\\)/, KWm = /^([a-z][a-z0-9+.-]*):/i, sXa = new Set(["http:", "https:", "mailto:", "file:", "vscode:", "vscode-insiders:", "tel:", "ftp:", "ftps:", "ssh:", "git:", "github:", "gitlab:", "bitbucket:", "slack:", "teams:"]);
    }
  });
function Hes(t) {
  let e = t.length;
  for (; e > 0 && t.charCodeAt(e - 1) === 47;) e--;
  const n = t.slice(0, e).replace(/\.git$/i, "");
  return !n || n === "/" ? "" : n.startsWith("/") ? n : `/${n}`;
}
function oXa(t) {
  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(t)) return t;
  const n = `https://${t}`;
  try {
    return new URL(n), n;
  } catch {
    const i = t.match(/^([^@/\s]+@)?([^:/\s]+):(.+)$/);
    if (i) {
      const r = i[1] ?? "",
        s = i[2],
        o = i[3];
      return `ssh://${r}${s}/${o}`;
    }
    return n;
  }
}
function YWm(t, e) {
  const n = Hes(e);
  return n ? `${t}${n}`.toLowerCase() : "";
}
function cg(t) {
  const e = xCi.get(t);
  if (e !== void 0) return e;
  const n = V1k(t);
  return xCi.size >= QWm && xCi.clear(), xCi.set(t, n), n;
}
function V1k(t) {
  const e = t.trim();
  if (!e) return "";
  try {
    const n = oXa(e),
      i = new URL(n);
    return YWm(i.hostname, i.pathname);
  } catch {
    const n = e.replace(/^(?:https?|ssh|git):\/\//i, ""),
      i = n.indexOf("/"),
      r = i === -1 ? n : n.slice(0, i),
      s = i === -1 ? "" : n.slice(i),
      o = r.includes("@") ? r.slice(r.lastIndexOf("@") + 1) : r;
    return YWm(o, s);
  }
}
function EO(t) {
  const e = t.trim();
  if (!e) return "";
  try {
    const n = new URL(oXa(e)),
      i = n.protocol === "http:" || n.protocol === "https:" ? n.protocol : "https:",
      r = n.host.toLowerCase(),
      s = Hes(n.pathname);
    return s ? `${i}//${r}${s}` : "";
  } catch {
    const n = cg(e);
    return n ? `https://${n}` : "";
  }
}
function Wes(t) {
  return /^origin(-[a-z0-9]+)?\.cursor\.com$/i.test(t);
}
function XWm(t) {
  let e = t.trim();
  if (e !== "") {
    e.startsWith("git@") ? e = `https://${e.slice(4).replace(":", "/")}` : /^[a-z][a-z0-9+.-]*:\/\//i.test(e) && !/^https?:\/\//i.test(e) ? e = e.replace(/^[a-z][a-z0-9+.-]*:\/\//i, "https://") : /^https?:\/\//i.test(e) || (e = `https://${e}`);
    try {
      return new URL(e);
    } catch {
      return;
    }
  }
}
function aXa(t) {
  if (t === void 0) return;
  if (OIn.has(t)) return OIn.get(t);
  const e = K1k(t);
  return OIn.size >= ZWm && OIn.clear(), OIn.set(t, e), e;
}
function K1k(t) {
  const e = t ? XWm(t) : void 0;
  if (e === void 0 || !Wes(e.hostname)) return;
  const n = Hes(e.pathname).split("/").filter(Boolean),
    i = n.length === 3 && n[0]?.toLowerCase() === "git",
    r = n.length === 2 && n[0]?.toLowerCase() !== "git";
  if (!i && !r) return;
  const s = i ? n[1] : n[0],
    o = i ? n[2] : n[1];
  if (!(!s || !o)) return Object.freeze({
    hostname: e.hostname,
    owner: s,
    name: o
  });
}
function bpe(t) {
  const e = aXa(t);
  return e === void 0 ? void 0 : {
    owner: e.owner,
    name: e.name
  };
}
function Ges({
  owner: t,
  name: e
}) {
  return `/git/${t}/${e}`;
}
function LIn(t) {
  const e = aXa(t);
  if (e !== void 0) return `${e.hostname}/git/${e.owner}/${e.name}`.toLowerCase();
}
function tf(t) {
  return LIn(t) ?? cg(t);
}
function EM(t) {
  return tf(t);
}
function pzt(t, e) {
  return t.length > 0 && t === e;
}
function Vot(t) {
  const e = new Set();
  for (const n of t) {
    const i = EM(n);
    i.length > 0 && e.add(i);
  }
  return e;
}
function Y1k(t) {
  const e = t?.trim() ?? "";
  if (e === "" || eGm.test(e)) return "";
  let n;
  try {
    n = new URL(oXa(e));
  } catch {
    return "";
  }
  const i = n.hostname.toLowerCase();
  if (i === "" || /^\.+$/.test(i)) return "";
  const r = Hes(n.pathname);
  if (r === "") return "";
  const s = n.port !== "" && (n.protocol === "http:" || n.protocol === "https:");
  return `https://${i}${s ? `:${n.port}` : ""}${r}`;
}
function X1k(t) {
  const e = Y1k(t);
  if (e === "") return;
  const n = new URL(e);
  if (!JWm.has(n.hostname)) return;
  const i = n.pathname.split("/").filter(Boolean);
  if (i.length !== 2) return;
  const [r, s] = i;
  if (!(!r || !s)) try {
    return {
      owner: decodeURIComponent(r),
      repo: decodeURIComponent(s)
    };
  } catch {
    return;
  }
}
function ube(t) {
  return bpe(t) !== void 0;
}
function lXa(t) {
  if (t === void 0 || t.trim() === "") return;
  const e = XWm(t);
  if (e === void 0) return "other";
  const n = e.hostname.toLowerCase();
  if (Wes(n)) return "origin";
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
function cXa(t) {
  return iGm.test(t);
}
function qes({
  primaryRepoUrl: t,
  githubMirrorRepoUrl: e
}) {
  const n = [],
    i = new Set(),
    r = s => {
      const o = s?.trim();
      if (!o) return;
      const a = tf(o);
      a.length === 0 || i.has(a) || (i.add(a), n.push(o));
    };
  return r(t), r(e), n;
}
function Q1k(t) {
  return t.startsWith("github.com/");
}
function Z1k(t) {
  return ube(t);
}
function J1k(t) {
  const {
      allowOriginRepos: e,
      selectedTargetRepoUrls: n
    } = t,
    i = Vot(n),
    r = t.cloudProjectRepoKeys !== void 0 ? t.cloudProjectRepoKeys : Vot(t.cloudProjectRepoUrls);
  if (e && [...i].find(Z1k)) return {
    status: "available"
  };
  for (const o of i) if (r.has(o)) return {
    status: "available"
  };
  const s = [...i].find(Q1k);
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
var xCi,
  QWm,
  zes,
  eSk,
  OIn,
  ZWm,
  JWm,
  eGm,
  tGm,
  nGm,
  iGm,
  uXa,
  dXa,
  Ves = L({
    "repo-url.ts"() {
      "use strict";

      E(), _a(), xCi = new Map(), QWm = 2048, zes = Bt1("prod").gitHost, eSk = new Map([...M9t, ["www.cursor.com", zes]]), OIn = new Map(), ZWm = 2048, JWm = new Set(["github.com", "www.github.com"]), eGm = /^\.{1,2}(\/|$)|^\//, tGm = "tmp-", nGm = 16, iGm = new RegExp(`^${tGm}[0-9a-f]{${nGm}}$`), uXa = 100, dXa = /^[A-Za-z0-9_-]+$/;
    }
  });
function tSk(t) {
  const e = /^(?:https:\/\/)?(?:[^@/]+@)?github\.com\/([^/]+)\/([^/]+?)(?:\.git)?\/?$/i.exec(t.trim());
  return e ? `${e[1]}/${e[2]}` : void 0;
}
function nSk(t) {
  if (t.switchedFromRepoUrl === void 0) return;
  const e = t.repoUrl?.trim();
  if (e) {
    if (t.forge === "origin") {
      const n = bpe(e);
      return n ? `${n.owner}/${n.name}` : void 0;
    }
    return tSk(e);
  }
}
function iSk(t, e) {
  return t === "origin" ? e !== void 0 ? `origin pr create -R ${e}` : "origin pr create" : e !== void 0 ? `gh pr create -R ${e}` : "gh pr create";
}
function hXa(t) {
  const e = t?.trim();
  if (!e) return "";
  const n = cg(e);
  return n.length > 0 ? n : EO(e);
}
function rSk(t) {
  if (t.length === 0) return [mXa, gXa, "Default to GitHub with `gh pr create` unless repository-specific guidance below says otherwise.", fXa].join(`
`);
  const e = [mXa, gXa, "When creating a new pull request, you MUST use the host/CLI below for each repository.", fXa];
  for (const n of t) {
    const i = n.forge,
      r = i === "origin",
      s = nSk(n),
      o = iSk(i, s),
      a = hXa(n.repoUrl) || hXa(n.switchedFromRepoUrl) || "this repository",
      l = hXa(n.switchedFromRepoUrl);
    e.push(""), e.push(`Repository: ${a}`), r ? e.push(`- Open new pull requests on Cursor Origin with \`${o}\` (or \`${o} --draft\`). Do not use \`gh pr create\` for this repository.`) : e.push(`- Open new pull requests on GitHub with \`${o}\` (or \`${o} --draft\`). Do not use \`origin pr create\` for this repository.`), e.push(`- Do not use \`gt\` for this repository unless you pass \`${r ? "--origin" : "--github"}\`.`), l.length > 0 && (r ? e.push(`- The local git remote (${l}) is the GitHub side of a mirror; push to that remote as usual, then create the PR on Cursor Origin with \`origin\` after mirror sync.${s ? ` Always pass the repository explicitly (\`${o}\`); do not let \`origin\` infer it from the GitHub remote.` : ""}`) : e.push(`- The local git remote (${l}) is the Cursor Origin side of a mirror; push to that remote as usual, then create the PR on GitHub with \`gh\` after mirror sync.${s ? ` Always pass the repository explicitly (\`${o}\`); do not let \`gh\` infer it from the Origin remote.` : ""}`));
  }
  return e.join(`
`);
}
function rGm(t) {
  return t.length > 0 && t.every(e => (e.isOriginBacked ?? ube(e.remoteUrl)) === !0) ? "origin" : "github";
}
var pXa,
  mXa,
  fXa,
  gXa,
  sSk = L({
    "local-pr-creation-forge.ts"() {
      "use strict";

      E(), Ves(), pXa = "cursor://internal/local-pr-creation-forge", mXa = "Preferred pull request host:", fXa = "This guidance applies only when opening a new pull request. If a PR already exists for the branch, update that existing PR with the same CLI you would use for that host; do not open a second PR on a different host because the preferred host changed.", gXa = ["Cursor can open new pull requests on either:", "- GitHub, with the `gh` CLI (`gh pr create`)", "- Cursor Origin (Cursor's own pull-request host \u2014 not the git remote named `origin`), with the `origin` CLI (`origin pr create`)", "Prefer `gh` or `origin` over `gt`. If you use `gt`, you MUST pass `--github` or `--origin` for the intended host."].join(`
`);
    }
  });
function oSk(t) {
  const e = t.message.case ?? "unknown";
  let n;
  const i = t.message.value;
  switch (t.message.case) {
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
    messageCase: e,
    messageSubCase: n
  };
}