var Ty,
  ky,
  sP,
  DH,
  OH,
  Sy,
  bYe = g({
    "mcpOAuthStoreMainService.js"() {
      "use strict";

      p(), le(), re(), j(), $e(), dd(), te(), zn(), Ws(), yYe(), MH(), Ty = "mcpOAuth.global.", ky = "mcpOAuth.secret.", sP = "mcpOAuth.extensionMigrationComplete", DH = /^[0-9A-Za-z_-]+$/, OH = class {
        constructor(e) {
          this.logService = e;
        }
        getLogger(e) {
          return {
            info: (t, n, r) => {
              this.logService.info(this.formatMessage(e, t), ...this.metadataArgs(e, n));
            },
            warn: (t, n, r) => {
              this.logService.warn(this.formatMessage(e, t), ...this.metadataArgs(e, n));
            },
            error: (t, n, r, s) => {
              const i = this.formatMessage(e, t);
              n ? this.logService.error(i, n, ...this.metadataArgs(e, r)) : this.logService.error(i, ...this.metadataArgs(e, r));
            },
            debug: (t, n, r) => {
              this.logService.debug(this.formatMessage(e, t), ...this.metadataArgs(e, n));
            },
            trace: (t, n, r) => {
              this.logService.trace(this.formatMessage(e, t), ...this.metadataArgs(e, n));
            }
          };
        }
        formatMessage(e, t) {
          return `[McpOAuthStoreMainService:${e}] ${t}`;
        }
        metadataArgs(e, t) {
          return t ? [{
            mcpMeta: {
              subkey: "cursor_mcp",
              source: "mcp_oauth_store_main",
              mcp_version: "main_process",
              identifier: e,
              ...t
            }
          }] : [];
        }
      }, Sy = class extends Y {
        constructor(e, t, n, r, s) {
          super(), this.applicationStorageService = e, this.storageMainService = t, this.encryptionMainService = n, this.userDataProfilesService = r, this.logService = s, this.secretSequencer = new CT(), this.attemptWriteQueues = new Map(), this._onDidChangeSecret = this._register(new N()), this.onDidChangeSecret = this._onDidChangeSecret.event, bze(new OH(s));
        }
        async getGlobalState(e) {
          await this.applicationStorageService.whenReady;
          const t = this.applicationStorageService.get(this.globalStorageKey(e), -1);
          if (t !== void 0) try {
            return JSON.parse(t);
          } catch {
            this.applicationStorageService.remove(this.globalStorageKey(e), -1);
            return;
          }
        }
        async updateGlobalState(e, t) {
          if (await this.applicationStorageService.whenReady, t === void 0) {
            this.applicationStorageService.remove(this.globalStorageKey(e), -1);
            return;
          }
          this.applicationStorageService.store(this.globalStorageKey(e), JSON.stringify(t), -1, 0);
        }
        async getGlobalStateKeys() {
          return await this.applicationStorageService.whenReady, this.applicationStorageService.keys(-1, 0).filter(e => e.startsWith(Ty)).map(e => NH(e.slice(Ty.length))).filter(e => e !== void 0);
        }
        async getSecret(e) {
          return this.secretSequencer.queue(e, async () => {
            await this.applicationStorageService.whenReady;
            const t = this.applicationStorageService.get(this.secretStorageKey(e), -1);
            if (t) try {
              return await this.encryptionMainService.decrypt(t);
            } catch (n) {
              this.logService.warn(`[McpOAuthStoreMainService] failed to decrypt secret: ${n instanceof Error ? n.message : String(n)}`), this.applicationStorageService.remove(this.secretStorageKey(e), -1), this.logCredentialsCleared(e, "decrypt_failure");
              return;
            }
          });
        }
        async setSecret(e, t) {
          return this.secretSequencer.queue(e, async () => {
            await this.applicationStorageService.whenReady;
            const n = await this.encryptionMainService.encrypt(t);
            this.applicationStorageService.store(this.secretStorageKey(e), n, -1, 1), this._onDidChangeSecret.fire(e);
          });
        }
        async setSecretIfAbsent(e, t) {
          return this.secretSequencer.queue(e, async () => {
            await this.applicationStorageService.whenReady;
            const n = this.secretStorageKey(e),
              r = this.applicationStorageService.get(n, -1);
            if (r) try {
              return await this.encryptionMainService.decrypt(r), !1;
            } catch (i) {
              this.logService.warn(`[McpOAuthStoreMainService] failed to decrypt secret during set-if-absent: ${i instanceof Error ? i.message : String(i)}`), this.applicationStorageService.remove(n, -1), this.logCredentialsCleared(e, "decrypt_failure_set_if_absent");
            }
            const s = await this.encryptionMainService.encrypt(t);
            return this.applicationStorageService.store(n, s, -1, 1), this._onDidChangeSecret.fire(e), !0;
          });
        }
        async deleteSecret(e) {
          return this.secretSequencer.queue(e, async () => {
            await this.applicationStorageService.whenReady, this.applicationStorageService.remove(this.secretStorageKey(e), -1), this._onDidChangeSecret.fire(e);
          });
        }
        async deleteSecretIfEquals(e, t) {
          return this.secretSequencer.queue(e, async () => {
            await this.applicationStorageService.whenReady;
            const n = this.secretStorageKey(e),
              r = this.applicationStorageService.get(n, -1);
            if (!r) return t === void 0;
            let s;
            try {
              s = await this.encryptionMainService.decrypt(r);
            } catch (i) {
              return this.logService.warn(`[McpOAuthStoreMainService] failed to decrypt secret during conditional delete: ${i instanceof Error ? i.message : String(i)}`), this.applicationStorageService.remove(n, -1), this.logCredentialsCleared(e, "decrypt_failure_conditional_delete"), this._onDidChangeSecret.fire(e), !0;
            }
            return s !== t ? !1 : (this.applicationStorageService.remove(n, -1), this._onDidChangeSecret.fire(e), !0);
          });
        }
        async getSecretKeys() {
          return await this.applicationStorageService.whenReady, this.applicationStorageService.keys(-1, 1).filter(e => e.startsWith(ky)).map(e => NH(e.slice(ky.length))).filter(e => e !== void 0);
        }
        async readAttempt(e) {
          const t = this.attemptFilePath(e);
          if (t) try {
            const n = await ko.promises.readFile(t, "utf8");
            return JSON.parse(n);
          } catch (n) {
            if (n?.code === "ENOENT") return;
            throw n;
          }
        }
        async writeAttempt(e, t) {
          const n = this.attemptFilePath(e);
          if (!n) throw new Error("Invalid OAuth attempt ID");
          await this.enqueueAttemptWrite(e, async () => {
            await ko.promises.mkdir(ou.dirname(n), {
              recursive: !0
            });
            const r = `${n}.${process.pid}.${wYe()}.tmp`;
            await ko.promises.writeFile(r, JSON.stringify(t), "utf8");
            try {
              await ko.promises.rename(r, n);
            } catch (s) {
              throw await ko.promises.unlink(r).catch(() => {}), s;
            }
          });
        }
        async deleteAttempt(e) {
          const t = this.attemptFilePath(e);
          t && (await ko.promises.unlink(t).catch(n => {
            if (n?.code !== "ENOENT") throw n;
          }), await this.deleteSecret(Mze(e)), await this.deleteSecret(Pze(e)));
        }
        async listAttempts() {
          const e = this.attemptRoot();
          let t;
          try {
            t = await ko.promises.readdir(e);
          } catch (r) {
            if (r?.code === "ENOENT") return [];
            throw r;
          }
          const n = [];
          for (const r of t) {
            if (!r.endsWith(".json")) continue;
            const s = await this.readAttempt(r.slice(0, -5));
            s !== void 0 && n.push(s);
          }
          return n;
        }
        async sweepStaleAttempts(e) {
          const t = this.attemptRoot();
          let n;
          try {
            n = await ko.promises.readdir(t);
          } catch (i) {
            if (i?.code === "ENOENT") return [];
            throw i;
          }
          const r = Date.now(),
            s = [];
          for (const i of n) {
            if (!i.endsWith(".json")) continue;
            const a = i.slice(0, -5),
              o = await this.readAttempt(a),
              l = EYe(o);
            (!l || r - l.createdAtMs > e) && (s.push(a), await this.deleteAttempt(a));
          }
          return s;
        }
        async diskKVSetIfAbsent(e, t) {
          return this.storageMainService.applicationStorage.cursorDiskKVSetIfAbsent(e, t);
        }
        async diskKVReplaceIfEquals(e, t, n) {
          return this.storageMainService.applicationStorage.cursorDiskKVReplaceIfEquals(e, t, n);
        }
        async diskKVDelete(e, t) {
          await this.storageMainService.applicationStorage.cursorDiskKVDelete(e, t);
        }
        async diskKVGet(e) {
          return this.storageMainService.applicationStorage.cursorDiskKVGet(e);
        }
        async markExtensionMigrationComplete() {
          await this.updateGlobalState(sP, !0);
        }
        async isExtensionMigrationComplete() {
          return (await this.getGlobalState(sP)) === !0;
        }
        globalStorageKey(e) {
          return `${Ty}${PH(e)}`;
        }
        secretStorageKey(e) {
          return `${ky}${PH(e)}`;
        }
        logCredentialsCleared(e, t) {
          const n = Oze(e),
            r = Lze(e);
          xze({
            identifier: n,
            reason: t,
            clearScope: r,
            storageKey: e,
            commandsVersion: "v2",
            mcpOAuthOwner: "mcp_oauth_store_main"
          }), this.logService.warn(`[McpOAuthStoreMainService] credentials cleared (reason=${t}, scope=${r}, identifier=${n})`);
        }
        attemptRoot() {
          return ou.join(this.userDataProfilesService.defaultProfile.globalStorageHome.with({
            scheme: $.file
          }).fsPath, "mcp-oauth-attempts");
        }
        attemptFilePath(e) {
          if (!DH.test(e)) return;
          const t = ou.resolve(this.attemptRoot()),
            n = ou.resolve(t, `${e}.json`),
            r = ou.relative(t, n);
          if (!(r.startsWith("..") || ou.isAbsolute(r))) return n;
        }
        enqueueAttemptWrite(e, t) {
          const r = (this.attemptWriteQueues.get(e) ?? Promise.resolve()).catch(() => {}).then(t);
          let s;
          return s = r.finally(() => {
            this.attemptWriteQueues.get(e) === s && this.attemptWriteQueues.delete(e);
          }).catch(() => {}), this.attemptWriteQueues.set(e, s), r;
        }
      }, Sy = W([w(0, vn), w(1, js), w(2, gc), w(3, Fs), w(4, Z)], Sy);
    }
  }),
  Ve,
  Ut = g({
    "code.js"() {
      "use strict";

      p(), Ve = (e => (e[e.Canceled = 1] = "Canceled", e[e.Unknown = 2] = "Unknown", e[e.InvalidArgument = 3] = "InvalidArgument", e[e.DeadlineExceeded = 4] = "DeadlineExceeded", e[e.NotFound = 5] = "NotFound", e[e.AlreadyExists = 6] = "AlreadyExists", e[e.PermissionDenied = 7] = "PermissionDenied", e[e.ResourceExhausted = 8] = "ResourceExhausted", e[e.FailedPrecondition = 9] = "FailedPrecondition", e[e.Aborted = 10] = "Aborted", e[e.OutOfRange = 11] = "OutOfRange", e[e.Unimplemented = 12] = "Unimplemented", e[e.Internal = 13] = "Internal", e[e.Unavailable = 14] = "Unavailable", e[e.DataLoss = 15] = "DataLoss", e[e.Unauthenticated = 16] = "Unauthenticated", e))(Ve || {});
    }
  });
function yy(e) {
  const t = Ve[e];
  return typeof t != "string" ? e.toString() : t[0].toLowerCase() + t.substring(1).replace(/[A-Z]/g, n => "_" + n.toLowerCase());
}
function RYe(e) {
  if (!wy) {
    wy = {};
    for (const t of Object.values(Ve)) typeof t != "string" && (wy[yy(t)] = t);
  }
  return wy[e];
}
var wy,
  LH = g({
    "code-string.js"() {
      "use strict";

      p(), Ut();
    }
  });
function CYe(e, t) {
  return e.length ? `[${yy(t)}] ${e}` : `[${yy(t)}]`;
}
var Et,
  Kt = g({
    "connect-error.js"() {
      "use strict";

      p(), Ut(), LH(), Et = class Mm extends Error {
        constructor(t, n = Ve.Unknown, r, s, i) {
          super(CYe(t, n)), this.name = "ConnectError", Object.setPrototypeOf(this, new.target.prototype), this.rawMessage = t, this.code = n, this.metadata = new Headers(r ?? {}), this.details = s ?? [], this.cause = i;
        }
        static from(t, n = Ve.Unknown) {
          return t instanceof Mm ? t : t instanceof Error ? t.name == "AbortError" ? new Mm(t.message, Ve.Canceled) : new Mm(t.message, n, void 0, void 0, t) : new Mm(String(t), n, void 0, void 0, t);
        }
        static [Symbol.hasInstance](t) {
          return t instanceof Error ? Object.getPrototypeOf(t) === Mm.prototype ? !0 : t.name === "ConnectError" && "code" in t && typeof t.code == "number" && "metadata" in t && "details" in t && Array.isArray(t.details) && "rawMessage" in t && typeof t.rawMessage == "string" && "cause" in t : !1;
        }
        findDetails(t) {
          const n = "typeName" in t ? {
              findMessage: s => s === t.typeName ? t : void 0
            } : t,
            r = [];
          for (const s of this.details) {
            if ("getType" in s) {
              n.findMessage(s.getType().typeName) && r.push(s);
              continue;
            }
            const i = n.findMessage(s.type);
            if (i) try {
              r.push(i.fromBinary(s.value));
            } catch {}
          }
          return r;
        }
      };
    }
  });
function Tn(e, t) {
  if (!e) throw new Error(t);
}
function Ey(e) {
  if (typeof e != "number") throw new Error("invalid int 32: " + typeof e);
  if (!Number.isInteger(e) || e > BH || e < GH) throw new Error("invalid int 32: " + e);
}
function iP(e) {
  if (typeof e != "number") throw new Error("invalid uint 32: " + typeof e);
  if (!Number.isInteger(e) || e > WH || e < 0) throw new Error("invalid uint 32: " + e);
}
function UH(e) {
  if (typeof e != "number") throw new Error("invalid float 32: " + typeof e);
  if (Number.isFinite(e) && (e > xH || e < FH)) throw new Error("invalid float 32: " + e);
}
var xH,
  FH,
  WH,
  BH,
  GH,
  Yi = g({
    "assert.js"() {
      "use strict";

      p(), xH = 34028234663852886e22, FH = -34028234663852886e22, WH = 4294967295, BH = 2147483647, GH = -2147483648;
    }
  });
function VH(e) {
  const t = e[aP];
  return Tn(t, "missing enum type on enum object"), t;
}
function $H(e, t, n, r) {
  e[aP] = jH(t, n.map(s => ({
    no: s.no,
    name: s.name,
    localName: e[s.no]
  })), r);
}
function jH(e, t, n) {
  const r = Object.create(null),
    s = Object.create(null),
    i = [];
  for (const a of t) {
    const o = HH(a);
    i.push(o), r[a.name] = o, s[a.no] = o;
  }
  return {
    typeName: e,
    values: i,
    findName(a) {
      return r[a];
    },
    findNumber(a) {
      return s[a];
    }
  };
}
function IYe(e, t, n) {
  const r = {};
  for (const s of t) {
    const i = HH(s);
    r[i.localName] = i.no, r[i.no] = i.localName;
  }
  return $H(r, e, t, n), r;
}
function HH(e) {
  return "localName" in e ? e : {
    ...e,
    localName: e.name
  };
}
var aP,
  oP = g({
    "enum.js"() {
      "use strict";

      p(), Yi(), aP = Symbol("@bufbuild/protobuf/enum-type");
    }
  }),
  fe,
  qr = g({
    "message.js"() {
      "use strict";

      p(), fe = class {
        equals(e) {
          return this.getType().runtime.util.equals(this.getType(), this, e);
        }
        clone() {
          return this.getType().runtime.util.clone(this);
        }
        fromBinary(e, t) {
          const n = this.getType(),
            r = n.runtime.bin,
            s = r.makeReadOptions(t);
          return r.readMessage(this, s.readerFactory(e), e.byteLength, s), this;
        }
        fromJson(e, t) {
          const n = this.getType(),
            r = n.runtime.json,
            s = r.makeReadOptions(t);
          return r.readMessage(n, e, s, this), this;
        }
        fromJsonString(e, t) {
          let n;
          try {
            n = JSON.parse(e);
          } catch (r) {
            throw new Error(`cannot decode ${this.getType().typeName} from JSON: ${r instanceof Error ? r.message : String(r)}`);
          }
          return this.fromJson(n, t);
        }
        toBinary(e) {
          const t = this.getType(),
            n = t.runtime.bin,
            r = n.makeWriteOptions(e),
            s = r.writerFactory();
          return n.writeMessage(this, s, r), s.finish();
        }
        toJson(e) {
          const t = this.getType(),
            n = t.runtime.json,
            r = n.makeWriteOptions(e);
          return n.writeMessage(this, r);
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
    }
  });
function AYe(e, t, n, r) {
  const s = r?.localName ?? t.substring(t.lastIndexOf(".") + 1),
    i = {
      [s]: function (a) {
        e.util.initFields(this), e.util.initPartial(a, this);
      }
    }[s];
  return Object.setPrototypeOf(i.prototype, new fe()), Object.assign(i, {
    runtime: e,
    typeName: t,
    fields: e.util.newFieldList(n),
    fromBinary(a, o) {
      return new i().fromBinary(a, o);
    },
    fromJson(a, o) {
      return new i().fromJson(a, o);
    },
    fromJsonString(a, o) {
      return new i().fromJsonString(a, o);
    },
    equals(a, o) {
      return e.util.equals(i, a, o);
    }
  }), i;
}
var MYe = g({
  "message-type.js"() {
    "use strict";

    p(), qr();
  }
});
function PYe() {
  let e = 0,
    t = 0;
  for (let r = 0; r < 28; r += 7) {
    let s = this.buf[this.pos++];
    if (e |= (s & 127) << r, (s & 128) == 0) return this.assertBounds(), [e, t];
  }
  let n = this.buf[this.pos++];
  if (e |= (n & 15) << 28, t = (n & 112) >> 4, (n & 128) == 0) return this.assertBounds(), [e, t];
  for (let r = 3; r <= 31; r += 7) {
    let s = this.buf[this.pos++];
    if (t |= (s & 127) << r, (s & 128) == 0) return this.assertBounds(), [e, t];
  }
  throw new Error("invalid varint");
}
function cP(e, t, n) {
  for (let i = 0; i < 28; i = i + 7) {
    const a = e >>> i,
      o = !(!(a >>> 7) && t == 0),
      l = (o ? a | 128 : a) & 255;
    if (n.push(l), !o) return;
  }
  const r = e >>> 28 & 15 | (t & 7) << 4,
    s = t >> 3 != 0;
  if (n.push((s ? r | 128 : r) & 255), !!s) {
    for (let i = 3; i < 31; i = i + 7) {
      const a = t >>> i,
        o = !!(a >>> 7),
        l = (o ? a | 128 : a) & 255;
      if (n.push(l), !o) return;
    }
    n.push(t >>> 31 & 1);
  }
}
function qH(e) {
  const t = e[0] === "-";
  t && (e = e.slice(1));
  const n = 1e6;
  let r = 0,
    s = 0;
  function i(a, o) {
    const l = Number(e.slice(a, o));
    s *= n, r = r * n + l, r >= Gh && (s = s + (r / Gh | 0), r = r % Gh);
  }
  return i(-24, -18), i(-18, -12), i(-12, -6), i(-6), t ? zH(r, s) : lP(r, s);
}
function NYe(e, t) {
  let n = lP(e, t);
  const r = n.hi & 2147483648;
  r && (n = zH(n.lo, n.hi));
  const s = KH(n.lo, n.hi);
  return r ? "-" + s : s;
}
function KH(e, t) {
  if ({
    lo: e,
    hi: t
  } = DYe(e, t), t <= 2097151) return String(Gh * t + e);
  const n = e & 16777215,
    r = (e >>> 24 | t << 8) & 16777215,
    s = t >> 16 & 65535;
  let i = n + r * 6777216 + s * 6710656,
    a = r + s * 8147497,
    o = s * 2;
  const l = 1e7;
  return i >= l && (a += Math.floor(i / l), i %= l), a >= l && (o += Math.floor(a / l), a %= l), o.toString() + dP(a) + dP(i);
}
function DYe(e, t) {
  return {
    lo: e >>> 0,
    hi: t >>> 0
  };
}
function lP(e, t) {
  return {
    lo: e | 0,
    hi: t | 0
  };
}
function zH(e, t) {
  return t = ~t, e ? e = ~e + 1 : t += 1, lP(e, t);
}
function YH(e, t) {
  if (e >= 0) {
    for (; e > 127;) t.push(e & 127 | 128), e = e >>> 7;
    t.push(e);
  } else {
    for (let n = 0; n < 9; n++) t.push(e & 127 | 128), e = e >> 7;
    t.push(1);
  }
}
function OYe() {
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
var Gh,
  dP,
  JH = g({
    "varint.js"() {
      "use strict";

      p(), Gh = 4294967296, dP = e => {
        const t = String(e);
        return "0000000".slice(t.length) + t;
      };
    }
  });
function LYe() {
  const e = new DataView(new ArrayBuffer(8));
  if (typeof BigInt == "function" && typeof e.getBigInt64 == "function" && typeof e.getBigUint64 == "function" && typeof e.setBigInt64 == "function" && typeof e.setBigUint64 == "function" && (typeof process != "object" || typeof process.env != "object" || process.env.BUF_BIGINT_DISABLE !== "1")) {
    const s = BigInt("-9223372036854775808"),
      i = BigInt("9223372036854775807"),
      a = BigInt("0"),
      o = BigInt("18446744073709551615");
    return {
      zero: BigInt(0),
      supported: !0,
      parse(l) {
        const d = typeof l == "bigint" ? l : BigInt(l);
        if (d > i || d < s) throw new Error(`int64 invalid: ${l}`);
        return d;
      },
      uParse(l) {
        const d = typeof l == "bigint" ? l : BigInt(l);
        if (d > o || d < a) throw new Error(`uint64 invalid: ${l}`);
        return d;
      },
      enc(l) {
        return e.setBigInt64(0, this.parse(l), !0), {
          lo: e.getInt32(0, !0),
          hi: e.getInt32(4, !0)
        };
      },
      uEnc(l) {
        return e.setBigInt64(0, this.uParse(l), !0), {
          lo: e.getInt32(0, !0),
          hi: e.getInt32(4, !0)
        };
      },
      dec(l, d) {
        return e.setInt32(0, l, !0), e.setInt32(4, d, !0), e.getBigInt64(0, !0);
      },
      uDec(l, d) {
        return e.setInt32(0, l, !0), e.setInt32(4, d, !0), e.getBigUint64(0, !0);
      }
    };
  }
  const n = s => Tn(/^-?[0-9]+$/.test(s), `int64 invalid: ${s}`),
    r = s => Tn(/^[0-9]+$/.test(s), `uint64 invalid: ${s}`);
  return {
    zero: "0",
    supported: !1,
    parse(s) {
      return typeof s != "string" && (s = s.toString()), n(s), s;
    },
    uParse(s) {
      return typeof s != "string" && (s = s.toString()), r(s), s;
    },
    enc(s) {
      return typeof s != "string" && (s = s.toString()), n(s), qH(s);
    },
    uEnc(s) {
      return typeof s != "string" && (s = s.toString()), r(s), qH(s);
    },
    dec(s, i) {
      return NYe(s, i);
    },
    uDec(s, i) {
      return KH(s, i);
    }
  };
}
var An,
  So = g({
    "proto-int64.js"() {
      "use strict";

      p(), Yi(), JH(), An = LYe();
    }
  }),
  V,
  yo,
  fi = g({
    "scalar.js"() {
      "use strict";

      p(), V = (e => (e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64", e))(V || {}), yo = (e => (e[e.BIGINT = 0] = "BIGINT", e[e.STRING = 1] = "STRING", e))(yo || {});
    }
  });
function wo(e, t, n) {
  if (t === n) return !0;
  if (e == V.BYTES) {
    if (!(t instanceof Uint8Array) || !(n instanceof Uint8Array) || t.length !== n.length) return !1;
    for (let r = 0; r < t.length; r++) if (t[r] !== n[r]) return !1;
    return !0;
  }
  switch (e) {
    case V.UINT64:
    case V.FIXED64:
    case V.INT64:
    case V.SFIXED64:
    case V.SINT64:
      return t == n;
  }
  return !1;
}
function cu(e, t) {
  switch (e) {
    case V.BOOL:
      return !1;
    case V.UINT64:
    case V.FIXED64:
    case V.INT64:
    case V.SFIXED64:
    case V.SINT64:
      return t == 0 ? An.zero : "0";
    case V.DOUBLE:
    case V.FLOAT:
      return 0;
    case V.BYTES:
      return new Uint8Array(0);
    case V.STRING:
      return "";
    default:
      return 0;
  }
}
function XH(e, t) {
  switch (e) {
    case V.BOOL:
      return t === !1;
    case V.STRING:
      return t === "";
    case V.BYTES:
      return t instanceof Uint8Array && !t.byteLength;
    default:
      return t == 0;
  }
}
var Eo = g({
  "scalars.js"() {
    "use strict";

    p(), So(), fi();
  }
});
function UYe(e, t, n, r) {
  let s;
  return {
    typeName: t,
    extendee: n,
    get field() {
      if (!s) {
        const i = typeof r == "function" ? r() : r;
        i.name = t.split(".").pop(), i.jsonName = `[${t}]`, s = e.util.newFieldList([i]).list()[0];
      }
      return s;
    },
    runtime: e
  };
}
function QH(e) {
  const t = e.field.localName,
    n = Object.create(null);
  return n[t] = xYe(e), [n, () => n[t]];
}
function xYe(e) {
  const t = e.field;
  if (t.repeated) return [];
  if (t.default !== void 0) return t.default;
  switch (t.kind) {
    case "enum":
      return t.T.values[0].no;
    case "scalar":
      return cu(t.T, t.L);
    case "message":
      const n = t.T,
        r = new n();
      return n.fieldWrapper ? n.fieldWrapper.unwrapField(r) : r;
    case "map":
      throw "map fields are not allowed to be extensions";
  }
}
function FYe(e, t) {
  if (!t.repeated && (t.kind == "enum" || t.kind == "scalar")) {
    for (let n = e.length - 1; n >= 0; --n) if (e[n].no == t.no) return [e[n]];
    return [];
  }
  return e.filter(n => n.no === t.no);
}
var uP = g({
    "extensions.js"() {
      "use strict";

      p(), Eo();
    }
  }),
  Ji,
  Vh,
  lu,
  mP = g({
    "proto-base64.js"() {
      "use strict";

      p(), Ji = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""), Vh = [];
      for (let e = 0; e < Ji.length; e++) Vh[Ji[e].charCodeAt(0)] = e;
      Vh[45] = Ji.indexOf("+"), Vh[95] = Ji.indexOf("/"), lu = {
        dec(e) {
          let t = e.length * 3 / 4;
          e[e.length - 2] == "=" ? t -= 2 : e[e.length - 1] == "=" && (t -= 1);
          let n = new Uint8Array(t),
            r = 0,
            s = 0,
            i,
            a = 0;
          for (let o = 0; o < e.length; o++) {
            if (i = Vh[e.charCodeAt(o)], i === void 0) switch (e[o]) {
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
                a = i, s = 1;
                break;
              case 1:
                n[r++] = a << 2 | (i & 48) >> 4, a = i, s = 2;
                break;
              case 2:
                n[r++] = (a & 15) << 4 | (i & 60) >> 2, a = i, s = 3;
                break;
              case 3:
                n[r++] = (a & 3) << 6 | i, s = 0;
                break;
            }
          }
          if (s == 1) throw Error("invalid base64 string.");
          return n.subarray(0, r);
        },
        enc(e) {
          let t = "",
            n = 0,
            r,
            s = 0;
          for (let i = 0; i < e.length; i++) switch (r = e[i], n) {
            case 0:
              t += Ji[r >> 2], s = (r & 3) << 4, n = 1;
              break;
            case 1:
              t += Ji[s | r >> 4], s = (r & 15) << 2, n = 2;
              break;
            case 2:
              t += Ji[s | r >> 6], t += Ji[r & 63], n = 0;
              break;
          }
          return n && (t += Ji[s], t += "=", n == 1 && (t += "=")), t;
        }
      };
    }
  });
function WYe(e, t, n) {
  eq(t, e);
  const r = t.runtime.bin.makeReadOptions(n),
    s = FYe(e.getType().runtime.bin.listUnknownFields(e), t.field),
    [i, a] = QH(t);
  for (const o of s) t.runtime.bin.readField(i, r.readerFactory(o.data), t.field, o.wireType, r);
  return a();
}
function BYe(e, t, n, r) {
  eq(t, e);
  const s = t.runtime.bin.makeReadOptions(r),
    i = t.runtime.bin.makeWriteOptions(r);
  if (ZH(e, t)) {
    const d = e.getType().runtime.bin.listUnknownFields(e).filter(u => u.no != t.field.no);
    e.getType().runtime.bin.discardUnknownFields(e);
    for (const u of d) e.getType().runtime.bin.onUnknownField(e, u.no, u.wireType, u.data);
  }
  const a = i.writerFactory();
  let o = t.field;
  !o.opt && !o.repeated && (o.kind == "enum" || o.kind == "scalar") && (o = {
    ...t.field,
    opt: !0
  }), t.runtime.bin.writeField(o, n, a, i);
  const l = s.readerFactory(a.finish());
  for (; l.pos < l.len;) {
    const [d, u] = l.tag(),
      m = l.skip(u, d);
    e.getType().runtime.bin.onUnknownField(e, d, u, m);
  }
}
function ZH(e, t) {
  const n = e.getType();
  return t.extendee.typeName === n.typeName && !!n.runtime.bin.listUnknownFields(e).find(r => r.no == t.field.no);
}
function eq(e, t) {
  Tn(e.extendee.typeName == t.getType().typeName, `extension ${e.typeName} can only be applied to message ${e.extendee.typeName}`);
}
var tq = g({
  "extension-accessor.js"() {
    "use strict";

    p(), Yi(), uP();
  }
});
function nq(e, t) {
  const n = e.localName;
  if (e.repeated) return t[n].length > 0;
  if (e.oneof) return t[e.oneof.localName].case === n;
  switch (e.kind) {
    case "enum":
    case "scalar":
      return e.opt || e.req ? t[n] !== void 0 : e.kind == "enum" ? t[n] !== e.T.values[0].no : !XH(e.T, t[n]);
    case "message":
      return t[n] !== void 0;
    case "map":
      return Object.keys(t[n]).length > 0;
  }
}
function rq(e, t) {
  const n = e.localName,
    r = !e.opt && !e.req;
  if (e.repeated) t[n] = [];else if (e.oneof) t[e.oneof.localName] = {
    case: void 0
  };else switch (e.kind) {
    case "map":
      t[n] = {};
      break;
    case "enum":
      t[n] = r ? e.T.values[0].no : void 0;
      break;
    case "scalar":
      t[n] = r ? cu(e.T, e.L) : void 0;
      break;
    case "message":
      t[n] = void 0;
      break;
  }
}
var sq = g({
  "reflect.js"() {
    "use strict";

    p(), Eo();
  }
});
function qc(e, t) {
  if (e === null || typeof e != "object" || !Object.getOwnPropertyNames(fe.prototype).every(r => r in e && typeof e[r] == "function")) return !1;
  const n = e.getType();
  return n === null || typeof n != "function" || !("typeName" in n) || typeof n.typeName != "string" ? !1 : t === void 0 ? !0 : n.typeName == t.typeName;
}
var bo = g({
  "is-message.js"() {
    "use strict";

    p(), qr();
  }
});
function iq(e, t) {
  const n = qc(t);
  return !n && !e.fieldWrapper ? new e(t) : n || !e.fieldWrapper ? t : e.fieldWrapper.wrapField(t);
}
var GYe,
  pP = g({
    "field-wrapper.js"() {
      "use strict";

      p(), fi(), bo(), GYe = {
        "google.protobuf.DoubleValue": V.DOUBLE,
        "google.protobuf.FloatValue": V.FLOAT,
        "google.protobuf.Int64Value": V.INT64,
        "google.protobuf.UInt64Value": V.UINT64,
        "google.protobuf.Int32Value": V.INT32,
        "google.protobuf.UInt32Value": V.UINT32,
        "google.protobuf.BoolValue": V.BOOL,
        "google.protobuf.StringValue": V.STRING,
        "google.protobuf.BytesValue": V.BYTES
      };
    }
  });
function VYe(e) {
  return e ? {
    ...fP,
    ...e
  } : fP;
}
function $Ye(e) {
  return e ? {
    ..._P,
    ...e
  } : _P;
}
function jYe() {
  return {
    makeReadOptions: VYe,
    makeWriteOptions: $Ye,
    readMessage(e, t, n, r) {
      if (t == null || Array.isArray(t) || typeof t != "object") throw new Error(`cannot decode message ${e.typeName} from JSON: ${Xi(t)}`);
      r = r ?? new e();
      const s = new Map(),
        i = n.typeRegistry;
      for (const [a, o] of Object.entries(t)) {
        const l = e.fields.findJsonName(a);
        if (l) {
          if (l.oneof) {
            if (o === null && l.kind == "scalar") continue;
            const d = s.get(l.oneof);
            if (d !== void 0) throw new Error(`cannot decode message ${e.typeName} from JSON: multiple keys for oneof "${l.oneof.name}" present: "${d}", "${a}"`);
            s.set(l.oneof, a);
          }
          aq(r, o, l, n, e);
        } else {
          let d = !1;
          if (i?.findExtension && a.startsWith("[") && a.endsWith("]")) {
            const u = i.findExtension(a.substring(1, a.length - 1));
            if (u && u.extendee.typeName == e.typeName) {
              d = !0;
              const [m, f] = QH(u);
              aq(m, o, u.field, n, u), BYe(r, u, f(), n);
            }
          }
          if (!d && !n.ignoreUnknownFields) throw new Error(`cannot decode message ${e.typeName} from JSON: key "${a}" is unknown`);
        }
      }
      return r;
    },
    writeMessage(e, t) {
      const n = e.getType(),
        r = {};
      let s;
      try {
        for (s of n.fields.byNumber()) {
          if (!nq(s, e)) {
            if (s.req) throw "required field not set";
            if (!t.emitDefaultValues || !qYe(s)) continue;
          }
          const a = s.oneof ? e[s.oneof.localName].value : e[s.localName],
            o = oq(s, a, t);
          o !== void 0 && (r[t.useProtoFieldName ? s.name : s.jsonName] = o);
        }
        const i = t.typeRegistry;
        if (i?.findExtensionFor) for (const a of n.runtime.bin.listUnknownFields(e)) {
          const o = i.findExtensionFor(n.typeName, a.no);
          if (o && ZH(e, o)) {
            const l = WYe(e, o, t),
              d = oq(o.field, l, t);
            d !== void 0 && (r[o.field.jsonName] = d);
          }
        }
      } catch (i) {
        const a = s ? `cannot encode field ${n.typeName}.${s.name} to JSON` : `cannot encode message ${n.typeName} to JSON`,
          o = i instanceof Error ? i.message : String(i);
        throw new Error(a + (o.length > 0 ? `: ${o}` : ""));
      }
      return r;
    },
    readScalar(e, t, n) {
      return $h(e, t, n ?? yo.BIGINT, !0);
    },
    writeScalar(e, t, n) {
      if (t !== void 0 && (n || XH(e, t))) return by(e, t);
    },
    debug: Xi
  };
}
function Xi(e) {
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