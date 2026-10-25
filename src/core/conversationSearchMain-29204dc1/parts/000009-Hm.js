function Hm(e) {
  if (!He(e) || !Array.isArray(e.conversations) || e.conversations.length > dt) return;
  const t = Te(e.scope);
  if (t === void 0) return;
  const n = [];
  for (const a of e.conversations) {
    if (!He(a)) return;
    const s = Te(a.conversationId);
    if (s === void 0 || typeof a.title != "string" || K.fromString(a.title).byteLength > 32e3 || typeof a.recency != "number" || !Number.isFinite(a.recency) || typeof a.isArchived != "boolean" || typeof a.branches != "string" || K.fromString(a.branches).byteLength > 32e3) return;
    n.push({
      conversationId: s,
      title: a.title,
      recency: a.recency,
      isArchived: a.isArchived,
      branches: a.branches
    });
  }
  return {
    scope: t,
    conversations: n
  };
}
function Ym(e) {
  if (!He(e) || !Array.isArray(e.candidates) || e.candidates.length > Ol) return;
  const t = Te(e.scope);
  if (t === void 0) return;
  const n = [];
  for (const a of e.candidates) {
    if (!He(a)) return;
    const s = Te(a.conversationId);
    if (s === void 0 || typeof a.kind != "string") return;
    switch (a.kind) {
      case "available":
        {
          const r = Te(a.fingerprint);
          if (r === void 0) return;
          n.push({
            kind: "available",
            conversationId: s,
            fingerprint: r
          });
          break;
        }
      case "unavailable":
        n.push({
          kind: "unavailable",
          conversationId: s
        });
        break;
      default:
        return;
    }
  }
  return {
    scope: t,
    candidates: n
  };
}
function Km(e) {
  if (!He(e) || !Array.isArray(e.conversations) || e.conversations.length > Ol) return;
  const t = Te(e.scope);
  if (t === void 0) return;
  const n = [];
  for (const s of e.conversations) {
    if (!He(s)) return;
    const r = Te(s.conversationId),
      o = Te(s.fingerprint);
    if (r === void 0 || o === void 0 || typeof s.body != "string" || K.fromString(s.body).byteLength > Gr) return;
    n.push({
      conversationId: r,
      fingerprint: o,
      body: s.body
    });
  }
  const a = {
    scope: t,
    conversations: n
  };
  if (!(Vm(a) > Wm)) return a;
}
function zm(e) {
  if (!He(e)) return;
  if (!("scope" in e) || e.scope === void 0) return {};
  const t = Te(e.scope);
  return t === void 0 ? void 0 : {
    scope: t
  };
}
var u8 = 600 * 1e3;
import * as Gt from "fs";
var Xm = "project-subagent",
  jm = "side-chat",
  Qm = "You are still in a side chat alongside the parent. Follow this turn's user message. Treat parent/inherited context as reference only \u2014 do not resume the parent's pending work unless this turn explicitly asks.",
  d8 = `<system_reminder>
${Qm}
</system_reminder>`,
  qr = "composerConvHeaders:",
  Ll = ["chats", "messages", "agentBlobs", "agentCheckpoints", "agentArtifacts", "checkpoints", "diffs", "cloudAgents", "composerIndex", "settings", "otherKv", "sqliteOverhead", "wal", "sqliteFree"],
  m8 = new Map(Ll.map((e, t) => [e, t])),
  g8 = Ll.filter(e => e !== "wal" && e !== "sqliteFree" && e !== "sqliteOverhead"),
  Zm = ["cloudAgents", "diffs", "checkpoints", "agentArtifacts", "agentCheckpoints"],
  eg = ["chats", "messages", "agentBlobs", "otherKv"],
  tg = ["settings", "composerIndex", ...Zm],
  h8 = [...tg, ...eg],
  p8 = 3600 * 1e3,
  f8 = 1024 * 1024,
  T8 = 512 * 1024 * 1024,
  _8 = 900 * 1e3,
  Ul = 6;
function ng(e) {
  return `${qr}${e}:`;
}
function ag(e, t) {
  return `${ng(e)}${String(t).padStart(Ul, "0")}`;
}
function sg(e, t) {
  return Array.from({
    length: t.chunkCount
  }, (n, a) => ag(e, a));
}
function Wr(e, t) {
  return typeof e == "number" && Number.isInteger(e) && e >= t;
}
var rg = 65536;
function ig(e) {
  if (typeof e != "object" || e === null) return !1;
  const t = e;
  return Wr(t.chunkSize, 1) && Wr(t.chunkCount, 0) && t.chunkCount <= rg && Wr(t.count, 0) && (t.generation === void 0 || typeof t.generation == "string");
}
function og(e) {
  return typeof e == "object" && e !== null && ig(e.headerLog);
}
function lg(e) {
  if (!e.startsWith(qr)) return;
  const t = e.lastIndexOf(":"),
    n = e.slice(qr.length, t),
    a = e.slice(t + 1);
  if (!(n.length === 0 || a.length < Ul || !/^\d+$/.test(a))) return {
    composerId: n,
    chunkIndex: Number(a)
  };
}
function cg(e) {
  return Array.isArray(e) && e.every(t => typeof t == "object" && t !== null && typeof t.bubbleId == "string");
}
function ug(e) {
  try {
    const t = JSON.parse(e);
    return cg(t) ? t : void 0;
  } catch {
    return;
  }
}
function xl(e, t, n) {
  const a = n?.firstChunk ?? 0,
    s = new Array(e.chunkCount).fill(void 0),
    r = new Array(e.chunkCount).fill(void 0);
  for (const [h, f] of t) {
    const _ = lg(h)?.chunkIndex;
    if (_ === void 0 || _ < a || _ >= e.chunkCount) continue;
    const R = ug(f);
    R && (s[_] = R, r[_] = f.length);
  }
  const o = [],
    l = new Set(),
    c = [];
  let u = 0,
    d = !0;
  for (let h = a; h < e.chunkCount; h++) {
    const f = s[h],
      _ = c.length;
    if (!f) o.push(h);else for (const R of f) l.has(R.bubbleId) ? u++ : (l.add(R.bubbleId), c.push(R));
    h < e.chunkCount - 1 && c.length - _ !== e.chunkSize && (d = !1);
  }
  const m = [];
  return (o.length > 0 || a === 0 && c.length < e.count) && m.push("missing_chunks"), u > 0 && m.push("duplicate_ids"), c.length > e.count && (c.length = e.count, m.push("count_mismatch")), {
    headers: c,
    damage: m,
    bytesByChunk: r,
    missingChunkIndexes: o,
    aligned: d
  };
}
async function dg(e, t, n, a) {
  const s = sg(t, n),
    r = a?.tail;
  if (r === void 0) return xl(n, s.length === 0 ? [] : await e.cursorDiskKVGetBatch(s), {
    firstChunk: 0
  });
  const o = [];
  let l = n.chunkCount,
    c = Math.max(0, l - Math.ceil(r / n.chunkSize) - 1);
  for (;;) {
    if (c < l) for (const d of await e.cursorDiskKVGetBatch(s.slice(c, l))) o.push(d);
    const u = xl(n, o, {
      firstChunk: c
    });
    if (c === 0 || u.headers.length >= r) return u;
    l = c, c = Math.max(0, c - (n.chunkCount - c));
  }
}
import { createHash as mg } from "crypto";
function W(e, t) {
  if (!e) throw new Error(t);
}
var gg = 34028234663852886e22,
  hg = -34028234663852886e22,
  pg = 4294967295,
  fg = 2147483647,
  Tg = -2147483648;
function Ha(e) {
  if (typeof e != "number") throw new Error("invalid int 32: " + typeof e);
  if (!Number.isInteger(e) || e > fg || e < Tg) throw new Error("invalid int 32: " + e);
}
function $r(e) {
  if (typeof e != "number") throw new Error("invalid uint 32: " + typeof e);
  if (!Number.isInteger(e) || e > pg || e < 0) throw new Error("invalid uint 32: " + e);
}
function Pl(e) {
  if (typeof e != "number") throw new Error("invalid float 32: " + typeof e);
  if (Number.isFinite(e) && (e > gg || e < hg)) throw new Error("invalid float 32: " + e);
}
var Cl = Symbol("@bufbuild/protobuf/enum-type");
function Fl(e) {
  const t = e[Cl];
  return W(t, "missing enum type on enum object"), t;
}
function Bl(e, t, n, a) {
  e[Cl] = Gl(t, n.map(s => ({
    no: s.no,
    name: s.name,
    localName: e[s.no]
  })), a);
}
function Gl(e, t, n) {
  const a = Object.create(null),
    s = Object.create(null),
    r = [];
  for (const o of t) {
    const l = ql(o);
    r.push(l), a[o.name] = l, s[o.no] = l;
  }
  return {
    typeName: e,
    values: r,
    findName(o) {
      return a[o];
    },
    findNumber(o) {
      return s[o];
    }
  };
}
function _g(e, t, n) {
  const a = {};
  for (const s of t) {
    const r = ql(s);
    a[r.localName] = r.no, a[r.no] = r.localName;
  }
  return Bl(a, e, t, n), a;
}
function ql(e) {
  return "localName" in e ? e : {
    ...e,
    localName: e.name
  };
}
var y = class {
  equals(e) {
    return this.getType().runtime.util.equals(this.getType(), this, e);
  }
  clone() {
    return this.getType().runtime.util.clone(this);
  }
  fromBinary(e, t) {
    const n = this.getType(),
      a = n.runtime.bin,
      s = a.makeReadOptions(t);
    return a.readMessage(this, s.readerFactory(e), e.byteLength, s), this;
  }
  fromJson(e, t) {
    const n = this.getType(),
      a = n.runtime.json,
      s = a.makeReadOptions(t);
    return a.readMessage(n, e, s, this), this;
  }
  fromJsonString(e, t) {
    let n;
    try {
      n = JSON.parse(e);
    } catch (a) {
      throw new Error(`cannot decode ${this.getType().typeName} from JSON: ${a instanceof Error ? a.message : String(a)}`);
    }
    return this.fromJson(n, t);
  }
  toBinary(e) {
    const t = this.getType(),
      n = t.runtime.bin,
      a = n.makeWriteOptions(e),
      s = a.writerFactory();
    return n.writeMessage(this, s, a), s.finish();
  }
  toJson(e) {
    const t = this.getType(),
      n = t.runtime.json,
      a = n.makeWriteOptions(e);
    return n.writeMessage(this, a);
  }
  toJsonString(e) {
    const t = this.toJson(e);
    return JSON.stringify(t, null, e?.prettySpaces ?? 0);
  }
  toJSON() {
    return this.toJson({
      emitDefaultValues: !0
    });
  }
  getType() {
    return Object.getPrototypeOf(this).constructor;
  }
};
function kg(e, t, n, a) {
  const s = a?.localName ?? t.substring(t.lastIndexOf(".") + 1),
    r = {
      [s]: function (o) {
        e.util.initFields(this), e.util.initPartial(o, this);
      }
    }[s];
  return Object.setPrototypeOf(r.prototype, new y()), Object.assign(r, {
    runtime: e,
    typeName: t,
    fields: e.util.newFieldList(n),
    fromBinary(o, l) {
      return new r().fromBinary(o, l);
    },
    fromJson(o, l) {
      return new r().fromJson(o, l);
    },
    fromJsonString(o, l) {
      return new r().fromJsonString(o, l);
    },
    equals(o, l) {
      return e.util.equals(r, o, l);
    }
  }), r;
}
function vg() {
  let e = 0,
    t = 0;
  for (let a = 0; a < 28; a += 7) {
    let s = this.buf[this.pos++];
    if (e |= (s & 127) << a, (s & 128) == 0) return this.assertBounds(), [e, t];
  }
  let n = this.buf[this.pos++];
  if (e |= (n & 15) << 28, t = (n & 112) >> 4, (n & 128) == 0) return this.assertBounds(), [e, t];
  for (let a = 3; a <= 31; a += 7) {
    let s = this.buf[this.pos++];
    if (t |= (s & 127) << a, (s & 128) == 0) return this.assertBounds(), [e, t];
  }
  throw new Error("invalid varint");
}
function Jr(e, t, n) {
  for (let r = 0; r < 28; r = r + 7) {
    const o = e >>> r,
      l = !(!(o >>> 7) && t == 0),
      c = (l ? o | 128 : o) & 255;
    if (n.push(c), !l) return;
  }
  const a = e >>> 28 & 15 | (t & 7) << 4,
    s = t >> 3 != 0;
  if (n.push((s ? a | 128 : a) & 255), !!s) {
    for (let r = 3; r < 31; r = r + 7) {
      const o = t >>> r,
        l = !!(o >>> 7),
        c = (l ? o | 128 : o) & 255;
      if (n.push(c), !l) return;
    }
    n.push(t >>> 31 & 1);
  }
}
var Ya = 4294967296;
function Wl(e) {
  const t = e[0] === "-";
  t && (e = e.slice(1));
  const n = 1e6;
  let a = 0,
    s = 0;
  function r(o, l) {
    const c = Number(e.slice(o, l));
    s *= n, a = a * n + c, a >= Ya && (s = s + (a / Ya | 0), a = a % Ya);
  }
  return r(-24, -18), r(-18, -12), r(-12, -6), r(-6), t ? Jl(a, s) : Vr(a, s);
}
function Eg(e, t) {
  let n = Vr(e, t);
  const a = n.hi & 2147483648;
  a && (n = Jl(n.lo, n.hi));
  const s = $l(n.lo, n.hi);
  return a ? "-" + s : s;
}
function $l(e, t) {
  if ({
    lo: e,
    hi: t
  } = yg(e, t), t <= 2097151) return String(Ya * t + e);
  const n = e & 16777215,
    a = (e >>> 24 | t << 8) & 16777215,
    s = t >> 16 & 65535;
  let r = n + a * 6777216 + s * 6710656,
    o = a + s * 8147497,
    l = s * 2;
  const c = 1e7;
  return r >= c && (o += Math.floor(r / c), r %= c), o >= c && (l += Math.floor(o / c), o %= c), l.toString() + Vl(o) + Vl(r);
}
function yg(e, t) {
  return {
    lo: e >>> 0,
    hi: t >>> 0
  };
}
function Vr(e, t) {
  return {
    lo: e | 0,
    hi: t | 0
  };
}
function Jl(e, t) {
  return t = ~t, e ? e = ~e + 1 : t += 1, Vr(e, t);
}
var Vl = e => {
  const t = String(e);
  return "0000000".slice(t.length) + t;
};
function Hl(e, t) {
  if (e >= 0) {
    for (; e > 127;) t.push(e & 127 | 128), e = e >>> 7;
    t.push(e);
  } else {
    for (let n = 0; n < 9; n++) t.push(e & 127 | 128), e = e >> 7;
    t.push(1);
  }
}
function Sg() {
  let e = this.buf[this.pos++],
    t = e & 127;
  if ((e & 128) == 0) return this.assertBounds(), t;
  if (e = this.buf[this.pos++], t |= (e & 127) << 7, (e & 128) == 0) return this.assertBounds(), t;
  if (e = this.buf[this.pos++], t |= (e & 127) << 14, (e & 128) == 0) return this.assertBounds(), t;
  if (e = this.buf[this.pos++], t |= (e & 127) << 21, (e & 128) == 0) return this.assertBounds(), t;
  e = this.buf[this.pos++], t |= (e & 15) << 28;
  for (let n = 5; (e & 128) !== 0 && n < 10; n++) e = this.buf[this.pos++];
  if ((e & 128) != 0) throw new Error("invalid varint");
  return this.assertBounds(), t >>> 0;
}
function Rg() {
  const e = new DataView(new ArrayBuffer(8));
  if (typeof BigInt == "function" && typeof e.getBigInt64 == "function" && typeof e.getBigUint64 == "function" && typeof e.setBigInt64 == "function" && typeof e.setBigUint64 == "function" && (typeof process != "object" || typeof process.env != "object" || process.env.BUF_BIGINT_DISABLE !== "1")) {
    const s = BigInt("-9223372036854775808"),
      r = BigInt("9223372036854775807"),
      o = BigInt("0"),
      l = BigInt("18446744073709551615");
    return {
      zero: BigInt(0),
      supported: !0,
      parse(c) {
        const u = typeof c == "bigint" ? c : BigInt(c);
        if (u > r || u < s) throw new Error(`int64 invalid: ${c}`);
        return u;
      },
      uParse(c) {
        const u = typeof c == "bigint" ? c : BigInt(c);
        if (u > l || u < o) throw new Error(`uint64 invalid: ${c}`);
        return u;
      },
      enc(c) {
        return e.setBigInt64(0, this.parse(c), !0), {
          lo: e.getInt32(0, !0),
          hi: e.getInt32(4, !0)
        };
      },
      uEnc(c) {
        return e.setBigInt64(0, this.uParse(c), !0), {
          lo: e.getInt32(0, !0),
          hi: e.getInt32(4, !0)
        };
      },
      dec(c, u) {
        return e.setInt32(0, c, !0), e.setInt32(4, u, !0), e.getBigInt64(0, !0);
      },
      uDec(c, u) {
        return e.setInt32(0, c, !0), e.setInt32(4, u, !0), e.getBigUint64(0, !0);
      }
    };
  }
  const n = s => W(/^-?[0-9]+$/.test(s), `int64 invalid: ${s}`),
    a = s => W(/^[0-9]+$/.test(s), `uint64 invalid: ${s}`);
  return {
    zero: "0",
    supported: !1,
    parse(s) {
      return typeof s != "string" && (s = s.toString()), n(s), s;
    },
    uParse(s) {
      return typeof s != "string" && (s = s.toString()), a(s), s;
    },
    enc(s) {
      return typeof s != "string" && (s = s.toString()), n(s), Wl(s);
    },
    uEnc(s) {
      return typeof s != "string" && (s = s.toString()), a(s), Wl(s);
    },
    dec(s, r) {
      return Eg(s, r);
    },
    uDec(s, r) {
      return $l(s, r);
    }
  };
}
var z = Rg(),
  p = (e => (e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64", e))(p || {}),
  Ye = (e => (e[e.BIGINT = 0] = "BIGINT", e[e.STRING = 1] = "STRING", e))(Ye || {});
function Ue(e, t, n) {
  if (t === n) return !0;
  if (e == p.BYTES) {
    if (!(t instanceof Uint8Array) || !(n instanceof Uint8Array) || t.length !== n.length) return !1;
    for (let a = 0; a < t.length; a++) if (t[a] !== n[a]) return !1;
    return !0;
  }
  switch (e) {
    case p.UINT64:
    case p.FIXED64:
    case p.INT64:
    case p.SFIXED64:
    case p.SINT64:
      return t == n;
  }
  return !1;
}
function mt(e, t) {
  switch (e) {
    case p.BOOL:
      return !1;
    case p.UINT64:
    case p.FIXED64:
    case p.INT64:
    case p.SFIXED64:
    case p.SINT64:
      return t == 0 ? z.zero : "0";
    case p.DOUBLE:
    case p.FLOAT:
      return 0;
    case p.BYTES:
      return new Uint8Array(0);
    case p.STRING:
      return "";
    default:
      return 0;
  }
}
function Yl(e, t) {
  switch (e) {
    case p.BOOL:
      return t === !1;
    case p.STRING:
      return t === "";
    case p.BYTES:
      return t instanceof Uint8Array && !t.byteLength;
    default:
      return t == 0;
  }
}
function Ag(e, t, n, a) {
  let s;
  return {
    typeName: t,
    extendee: n,
    get field() {
      if (!s) {
        const r = typeof a == "function" ? a() : a;
        r.name = t.split(".").pop(), r.jsonName = `[${t}]`, s = e.util.newFieldList([r]).list()[0];
      }
      return s;
    },
    runtime: e
  };
}
function Kl(e) {
  const t = e.field.localName,
    n = Object.create(null);
  return n[t] = wg(e), [n, () => n[t]];
}
function wg(e) {
  const t = e.field;
  if (t.repeated) return [];
  if (t.default !== void 0) return t.default;
  switch (t.kind) {
    case "enum":
      return t.T.values[0].no;
    case "scalar":
      return mt(t.T, t.L);
    case "message":
      const n = t.T,
        a = new n();
      return n.fieldWrapper ? n.fieldWrapper.unwrapField(a) : a;
    case "map":
      throw "map fields are not allowed to be extensions";
  }
}
function bg(e, t) {
  if (!t.repeated && (t.kind == "enum" || t.kind == "scalar")) {
    for (let n = e.length - 1; n >= 0; --n) if (e[n].no == t.no) return [e[n]];
    return [];
  }
  return e.filter(n => n.no === t.no);
}
var Ie = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""),
  Ka = [];
for (let e = 0; e < Ie.length; e++) Ka[Ie[e].charCodeAt(0)] = e;
Ka[45] = Ie.indexOf("+"), Ka[95] = Ie.indexOf("/");
var zl = {
  dec(e) {
    let t = e.length * 3 / 4;
    e[e.length - 2] == "=" ? t -= 2 : e[e.length - 1] == "=" && (t -= 1);
    let n = new Uint8Array(t),
      a = 0,
      s = 0,
      r,
      o = 0;
    for (let l = 0; l < e.length; l++) {
      if (r = Ka[e.charCodeAt(l)], r === void 0) switch (e[l]) {
        case "=":
          s = 0;
        case `
`:
        case "\r":
        case "	":
        case " ":
          continue;
        default:
          throw Error("invalid base64 string.");
      }
      switch (s) {
        case 0:
          o = r, s = 1;
          break;
        case 1:
          n[a++] = o << 2 | (r & 48) >> 4, o = r, s = 2;
          break;
        case 2:
          n[a++] = (o & 15) << 4 | (r & 60) >> 2, o = r, s = 3;
          break;
        case 3:
          n[a++] = (o & 3) << 6 | r, s = 0;
          break;
      }
    }
    if (s == 1) throw Error("invalid base64 string.");
    return n.subarray(0, a);
  },
  enc(e) {
    let t = "",
      n = 0,
      a,
      s = 0;
    for (let r = 0; r < e.length; r++) switch (a = e[r], n) {
      case 0:
        t += Ie[a >> 2], s = (a & 3) << 4, n = 1;
        break;
      case 1:
        t += Ie[s | a >> 4], s = (a & 15) << 2, n = 2;
        break;
      case 2:
        t += Ie[s | a >> 6], t += Ie[a & 63], n = 0;
        break;
    }
    return n && (t += Ie[s], t += "=", n == 1 && (t += "=")), t;
  }
};
function Ig(e, t, n) {
  jl(t, e);
  const a = t.runtime.bin.makeReadOptions(n),
    s = bg(e.getType().runtime.bin.listUnknownFields(e), t.field),
    [r, o] = Kl(t);
  for (const l of s) t.runtime.bin.readField(r, a.readerFactory(l.data), t.field, l.wireType, a);
  return o();
}
function Ng(e, t, n, a) {
  jl(t, e);
  const s = t.runtime.bin.makeReadOptions(a),
    r = t.runtime.bin.makeWriteOptions(a);
  if (Xl(e, t)) {
    const u = e.getType().runtime.bin.listUnknownFields(e).filter(d => d.no != t.field.no);
    e.getType().runtime.bin.discardUnknownFields(e);
    for (const d of u) e.getType().runtime.bin.onUnknownField(e, d.no, d.wireType, d.data);
  }
  const o = r.writerFactory();
  let l = t.field;
  !l.opt && !l.repeated && (l.kind == "enum" || l.kind == "scalar") && (l = {
    ...t.field,
    opt: !0
  }), t.runtime.bin.writeField(l, n, o, r);
  const c = s.readerFactory(o.finish());
  for (; c.pos < c.len;) {
    const [u, d] = c.tag(),
      m = c.skip(d, u);
    e.getType().runtime.bin.onUnknownField(e, u, d, m);
  }
}
function Xl(e, t) {
  const n = e.getType();
  return t.extendee.typeName === n.typeName && !!n.runtime.bin.listUnknownFields(e).find(a => a.no == t.field.no);
}
function jl(e, t) {
  W(e.extendee.typeName == t.getType().typeName, `extension ${e.typeName} can only be applied to message ${e.extendee.typeName}`);
}
function Ql(e, t) {
  const n = e.localName;
  if (e.repeated) return t[n].length > 0;
  if (e.oneof) return t[e.oneof.localName].case === n;
  switch (e.kind) {
    case "enum":
    case "scalar":
      return e.opt || e.req ? t[n] !== void 0 : e.kind == "enum" ? t[n] !== e.T.values[0].no : !Yl(e.T, t[n]);
    case "message":
      return t[n] !== void 0;
    case "map":
      return Object.keys(t[n]).length > 0;
  }
}
function Zl(e, t) {
  const n = e.localName,
    a = !e.opt && !e.req;
  if (e.repeated) t[n] = [];else if (e.oneof) t[e.oneof.localName] = {
    case: void 0
  };else switch (e.kind) {
    case "map":
      t[n] = {};
      break;
    case "enum":
      t[n] = a ? e.T.values[0].no : void 0;
      break;
    case "scalar":
      t[n] = a ? mt(e.T, e.L) : void 0;
      break;
    case "message":
      t[n] = void 0;
      break;
  }
}
function Ke(e, t) {
  if (e === null || typeof e != "object" || !Object.getOwnPropertyNames(y.prototype).every(a => a in e && typeof e[a] == "function")) return !1;
  const n = e.getType();
  return n === null || typeof n != "function" || !("typeName" in n) || typeof n.typeName != "string" ? !1 : t === void 0 ? !0 : n.typeName == t.typeName;
}
function ec(e, t) {
  const n = Ke(t);
  return !n && !e.fieldWrapper ? new e(t) : n || !e.fieldWrapper ? t : e.fieldWrapper.wrapField(t);
}
var v8 = {
    "google.protobuf.DoubleValue": p.DOUBLE,
    "google.protobuf.FloatValue": p.FLOAT,
    "google.protobuf.Int64Value": p.INT64,
    "google.protobuf.UInt64Value": p.UINT64,
    "google.protobuf.Int32Value": p.INT32,
    "google.protobuf.UInt32Value": p.UINT32,
    "google.protobuf.BoolValue": p.BOOL,
    "google.protobuf.StringValue": p.STRING,
    "google.protobuf.BytesValue": p.BYTES
  },
  tc = {
    ignoreUnknownFields: !1
  },
  nc = {
    emitDefaultValues: !1,
    enumAsInteger: !1,
    useProtoFieldName: !1,
    prettySpaces: 0
  };
function Dg(e) {
  return e ? {
    ...tc,
    ...e
  } : tc;
}
function Og(e) {
  return e ? {
    ...nc,
    ...e
  } : nc;
}
var za = Symbol(),
  Xa = Symbol();
function Mg() {
  return {
    makeReadOptions: Dg,
    makeWriteOptions: Og,
    readMessage(e, t, n, a) {
      if (t == null || Array.isArray(t) || typeof t != "object") throw new Error(`cannot decode message ${e.typeName} from JSON: ${_e(t)}`);
      a = a ?? new e();
      const s = new Map(),
        r = n.typeRegistry;
      for (const [o, l] of Object.entries(t)) {
        const c = e.fields.findJsonName(o);
        if (c) {
          if (c.oneof) {
            if (l === null && c.kind == "scalar") continue;
            const u = s.get(c.oneof);
            if (u !== void 0) throw new Error(`cannot decode message ${e.typeName} from JSON: multiple keys for oneof "${c.oneof.name}" present: "${u}", "${o}"`);
            s.set(c.oneof, o);
          }
          ac(a, l, c, n, e);
        } else {
          let u = !1;
          if (r?.findExtension && o.startsWith("[") && o.endsWith("]")) {
            const d = r.findExtension(o.substring(1, o.length - 1));
            if (d && d.extendee.typeName == e.typeName) {
              u = !0;
              const [m, h] = Kl(d);
              ac(m, l, d.field, n, d), Ng(a, d, h(), n);
            }
          }
          if (!u && !n.ignoreUnknownFields) throw new Error(`cannot decode message ${e.typeName} from JSON: key "${o}" is unknown`);
        }
      }
      return a;
    },
    writeMessage(e, t) {
      const n = e.getType(),
        a = {};
      let s;
      try {
        for (s of n.fields.byNumber()) {
          if (!Ql(s, e)) {
            if (s.req) throw "required field not set";
            if (!t.emitDefaultValues || !Ug(s)) continue;
          }
          const o = s.oneof ? e[s.oneof.localName].value : e[s.localName],
            l = sc(s, o, t);
          l !== void 0 && (a[t.useProtoFieldName ? s.name : s.jsonName] = l);
        }
        const r = t.typeRegistry;
        if (r?.findExtensionFor) for (const o of n.runtime.bin.listUnknownFields(e)) {
          const l = r.findExtensionFor(n.typeName, o.no);
          if (l && Xl(e, l)) {
            const c = Ig(e, l, t),
              u = sc(l.field, c, t);
            u !== void 0 && (a[l.field.jsonName] = u);
          }
        }
      } catch (r) {
        const o = s ? `cannot encode field ${n.typeName}.${s.name} to JSON` : `cannot encode message ${n.typeName} to JSON`,
          l = r instanceof Error ? r.message : String(r);
        throw new Error(o + (l.length > 0 ? `: ${l}` : ""));
      }
      return a;
    },
    readScalar(e, t, n) {
      return qt(e, t, n ?? Ye.BIGINT, !0);
    },
    writeScalar(e, t, n) {
      if (t !== void 0 && (n || Yl(e, t))) return ja(e, t);
    },
    debug: _e
  };
}
function _e(e) {
  if (e === null) return "null";
  switch (typeof e) {
    case "object":
      return Array.isArray(e) ? "array" : "object";
    case "string":
      return e.length > 100 ? "string" : `"${e.split('"').join('\\"')}"`;
    default:
      return String(e);
  }
}
function ac(e, t, n, a, s) {
  let r = n.localName;
  if (n.repeated) {
    if (W(n.kind != "map"), t === null) return;
    if (!Array.isArray(t)) throw new Error(`cannot decode field ${s.typeName}.${n.name} from JSON: ${_e(t)}`);
    const o = e[r];
    for (const l of t) {
      if (l === null) throw new Error(`cannot decode field ${s.typeName}.${n.name} from JSON: ${_e(l)}`);
      switch (n.kind) {
        case "message":
          o.push(n.T.fromJson(l, a));
          break;
        case "enum":
          const c = Hr(n.T, l, a.ignoreUnknownFields, !0);
          c !== Xa && o.push(c);
          break;
        case "scalar":
          try {
            o.push(qt(n.T, l, n.L, !0));
          } catch (u) {
            let d = `cannot decode field ${s.typeName}.${n.name} from JSON: ${_e(l)}`;
            throw u instanceof Error && u.message.length > 0 && (d += `: ${u.message}`), new Error(d);
          }
          break;
      }
    }
  } else if (n.kind == "map") {
    if (t === null) return;
    if (typeof t != "object" || Array.isArray(t)) throw new Error(`cannot decode field ${s.typeName}.${n.name} from JSON: ${_e(t)}`);
    const o = e[r];
    for (const [l, c] of Object.entries(t)) {
      if (c === null) throw new Error(`cannot decode field ${s.typeName}.${n.name} from JSON: map value null`);
      let u;
      try {
        u = Lg(n.K, l);
      } catch (d) {
        let m = `cannot decode map key for field ${s.typeName}.${n.name} from JSON: ${_e(t)}`;
        throw d instanceof Error && d.message.length > 0 && (m += `: ${d.message}`), new Error(m);
      }
      switch (n.V.kind) {
        case "message":
          o[u] = n.V.T.fromJson(c, a);
          break;
        case "enum":
          const d = Hr(n.V.T, c, a.ignoreUnknownFields, !0);
          d !== Xa && (o[u] = d);
          break;
        case "scalar":
          try {
            o[u] = qt(n.V.T, c, Ye.BIGINT, !0);
          } catch (m) {
            let h = `cannot decode map value for field ${s.typeName}.${n.name} from JSON: ${_e(t)}`;
            throw m instanceof Error && m.message.length > 0 && (h += `: ${m.message}`), new Error(h);
          }
          break;
      }
    }
  } else switch (n.oneof && (e = e[n.oneof.localName] = {
    case: r
  }, r = "value"), n.kind) {
    case "message":
      const o = n.T;
      if (t === null && o.typeName != "google.protobuf.Value") return;
      let l = e[r];
      Ke(l) ? l.fromJson(t, a) : (e[r] = l = o.fromJson(t, a), o.fieldWrapper && !n.oneof && (e[r] = o.fieldWrapper.unwrapField(l)));
      break;
    case "enum":
      const c = Hr(n.T, t, a.ignoreUnknownFields, !1);
      switch (c) {
        case za:
          Zl(n, e);
          break;
        case Xa:
          break;
        default:
          e[r] = c;
          break;
      }
      break;
    case "scalar":
      try {
        const u = qt(n.T, t, n.L, !1);
        switch (u) {
          case za:
            Zl(n, e);
            break;
          default:
            e[r] = u;
            break;
        }
      } catch (u) {
        let d = `cannot decode field ${s.typeName}.${n.name} from JSON: ${_e(t)}`;
        throw u instanceof Error && u.message.length > 0 && (d += `: ${u.message}`), new Error(d);
      }
      break;
  }
}
function Lg(e, t) {
  if (e === p.BOOL) switch (t) {
    case "true":
      t = !0;
      break;
    case "false":
      t = !1;
      break;
  }
  return qt(e, t, Ye.BIGINT, !0).toString();
}
function qt(e, t, n, a) {
  if (t === null) return a ? mt(e, n) : za;
  switch (e) {
    case p.DOUBLE:
    case p.FLOAT:
      if (t === "NaN") return Number.NaN;
      if (t === "Infinity") return Number.POSITIVE_INFINITY;
      if (t === "-Infinity") return Number.NEGATIVE_INFINITY;
      if (t === "" || typeof t == "string" && t.trim().length !== t.length || typeof t != "string" && typeof t != "number") break;
      const s = Number(t);
      if (Number.isNaN(s) || !Number.isFinite(s)) break;
      return e == p.FLOAT && Pl(s), s;
    case p.INT32:
    case p.FIXED32:
    case p.SFIXED32:
    case p.SINT32:
    case p.UINT32:
      let r;
      if (typeof t == "number" ? r = t : typeof t == "string" && t.length > 0 && t.trim().length === t.length && (r = Number(t)), r === void 0) break;
      return e == p.UINT32 || e == p.FIXED32 ? $r(r) : Ha(r), r;
    case p.INT64:
    case p.SFIXED64:
    case p.SINT64:
      if (typeof t != "number" && typeof t != "string") break;
      const o = z.parse(t);
      return n ? o.toString() : o;
    case p.FIXED64:
    case p.UINT64:
      if (typeof t != "number" && typeof t != "string") break;
      const l = z.uParse(t);
      return n ? l.toString() : l;
    case p.BOOL:
      if (typeof t != "boolean") break;
      return t;
    case p.STRING:
      if (typeof t != "string") break;
      try {
        encodeURIComponent(t);
      } catch {
        throw new Error("invalid UTF8");
      }
      return t;
    case p.BYTES:
      if (t === "") return new Uint8Array(0);
      if (typeof t != "string") break;
      return zl.dec(t);
  }
  throw new Error();
}
function Hr(e, t, n, a) {
  if (t === null) return e.typeName == "google.protobuf.NullValue" ? 0 : a ? e.values[0].no : za;
  switch (typeof t) {
    case "number":
      if (Number.isInteger(t)) return t;
      break;
    case "string":
      const s = e.findName(t);
      if (s !== void 0) return s.no;
      if (n) return Xa;
      break;
  }
  throw new Error(`cannot decode enum ${e.typeName} from JSON: ${_e(t)}`);
}
function Ug(e) {
  return e.repeated || e.kind == "map" ? !0 : !(e.oneof || e.kind == "message" || e.opt || e.req);
}
function sc(e, t, n) {
  if (e.kind == "map") {
    W(typeof t == "object" && t != null);
    const a = {},
      s = Object.entries(t);
    switch (e.V.kind) {
      case "scalar":
        for (const [o, l] of s) a[o.toString()] = ja(e.V.T, l);
        break;
      case "message":
        for (const [o, l] of s) a[o.toString()] = l.toJson(n);
        break;
      case "enum":
        const r = e.V.T;
        for (const [o, l] of s) a[o.toString()] = Yr(r, l, n.enumAsInteger);
        break;
    }
    return n.emitDefaultValues || s.length > 0 ? a : void 0;
  }
  if (e.repeated) {
    W(Array.isArray(t));
    const a = [];
    switch (e.kind) {
      case "scalar":
        for (let s = 0; s < t.length; s++) a.push(ja(e.T, t[s]));
        break;
      case "enum":
        for (let s = 0; s < t.length; s++) a.push(Yr(e.T, t[s], n.enumAsInteger));
        break;
      case "message":
        for (let s = 0; s < t.length; s++) a.push(t[s].toJson(n));
        break;
    }
    return n.emitDefaultValues || a.length > 0 ? a : void 0;
  }
  switch (e.kind) {
    case "scalar":
      return ja(e.T, t);
    case "enum":
      return Yr(e.T, t, n.enumAsInteger);
    case "message":
      return ec(e.T, t).toJson(n);
  }
}
function Yr(e, t, n) {
  return W(typeof t == "number"), e.typeName == "google.protobuf.NullValue" ? null : n ? t : e.findNumber(t)?.name ?? t;
}
function ja(e, t) {
  switch (e) {
    case p.INT32:
    case p.SFIXED32:
    case p.SINT32:
    case p.FIXED32:
    case p.UINT32:
      return W(typeof t == "number"), t;
    case p.FLOAT:
    case p.DOUBLE:
      return W(typeof t == "number"), Number.isNaN(t) ? "NaN" : t === Number.POSITIVE_INFINITY ? "Infinity" : t === Number.NEGATIVE_INFINITY ? "-Infinity" : t;
    case p.STRING:
      return W(typeof t == "string"), t;
    case p.BOOL:
      return W(typeof t == "boolean"), t;
    case p.UINT64:
    case p.FIXED64:
    case p.INT64:
    case p.SFIXED64:
    case p.SINT64:
      return W(typeof t == "bigint" || typeof t == "string" || typeof t == "number"), t.toString();
    case p.BYTES:
      return W(t instanceof Uint8Array), zl.enc(t);
  }
}