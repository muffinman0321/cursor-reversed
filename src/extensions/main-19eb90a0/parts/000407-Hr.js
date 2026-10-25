Hr = e => Vr.has(e),
        Wr = e => Yr.has(e),
        Kr = new Set(["0", "", "1", "2", "3", "4", "5", "6", "7", "D"]),
        Vr = new Map([["0", "File"], ["", "OldFile"], ["1", "Link"], ["2", "SymbolicLink"], ["3", "CharacterDevice"], ["4", "BlockDevice"], ["5", "Directory"], ["6", "FIFO"], ["7", "ContiguousFile"], ["g", "GlobalExtendedHeader"], ["x", "ExtendedHeader"], ["A", "SolarisACL"], ["D", "GNUDumpDir"], ["I", "Inode"], ["K", "NextFileHasLongLinkpath"], ["L", "NextFileHasLongPath"], ["M", "ContinuationFile"], ["N", "OldGnuLongPath"], ["S", "SparseFile"], ["V", "TapeVolumeHeader"], ["X", "OldExtendedHeader"]]),
        Yr = new Map(Array.from(Vr).map(e => [e[1], e[0]])),
        Zr = class {
          cksumValid = !1;
          needPax = !1;
          nullBlock = !1;
          block;
          path;
          mode;
          uid;
          gid;
          size;
          cksum;
          #A = "Unsupported";
          linkpath;
          uname;
          gname;
          devmaj = 0;
          devmin = 0;
          atime;
          ctime;
          mtime;
          charset;
          comment;
          constructor(e, t = 0, r, n) {
            Buffer.isBuffer(e) ? this.decode(e, t || 0, r, n) : e && this.#J(e);
          }
          decode(e, t, r, n) {
            if (t || (t = 0), !(e && e.length >= t + 512)) throw new Error("need 512 bytes for header");
            let s = Xr(e, t + 156, 1),
              o = Kr.has(s),
              i = o ? r : void 0,
              a = o ? n : void 0;
            if (this.path = i?.path ?? Xr(e, t, 100), this.mode = i?.mode ?? a?.mode ?? rn(e, t + 100, 8), this.uid = i?.uid ?? a?.uid ?? rn(e, t + 108, 8), this.gid = i?.gid ?? a?.gid ?? rn(e, t + 116, 8), this.size = void 0 === (c = i?.size ?? a?.size ?? rn(e, t + 124, 12)) || c < 0 ? void 0 : c, this.mtime = i?.mtime ?? a?.mtime ?? en(e, t + 136, 12), this.cksum = rn(e, t + 148, 12), a && this.#J(a, !0), i && this.#J(i), Hr(s) && (this.#A = s || "0"), "0" === this.#A && "/" === this.path.slice(-1) && (this.#A = "5"), "5" === this.#A && (this.size = 0), this.linkpath = Xr(e, t + 157, 100), "ustar\x0000" === e.subarray(t + 257, t + 265).toString()) if (this.uname = i?.uname ?? a?.uname ?? Xr(e, t + 265, 32), this.gname = i?.gname ?? a?.gname ?? Xr(e, t + 297, 32), this.devmaj = i?.devmaj ?? a?.devmaj ?? rn(e, t + 329, 8) ?? 0, this.devmin = i?.devmin ?? a?.devmin ?? rn(e, t + 337, 8) ?? 0, 0 !== e[t + 475]) {
              let r = Xr(e, t + 345, 155);
              this.path = r + "/" + this.path;
            } else {
              let s = Xr(e, t + 345, 130);
              s && (this.path = s + "/" + this.path), this.atime = r?.atime ?? n?.atime ?? en(e, t + 476, 12), this.ctime = r?.ctime ?? n?.ctime ?? en(e, t + 488, 12);
            }
            var c;
            let l = 256;
            for (let r = t; r < t + 148; r++) l += e[r];
            for (let r = t + 156; r < t + 512; r++) l += e[r];
            this.cksumValid = l === this.cksum, void 0 === this.cksum && 256 === l && (this.nullBlock = !0);
          }
          #J(e, t = !1) {
            Object.assign(this, Object.fromEntries(Object.entries(e).filter(([e, r]) => !(null == r || "size" === e && Number(r) < 0 || "path" === e && t || "linkpath" === e && t || "global" === e))));
          }
          encode(e, t = 0) {
            if (e || (e = this.block = Buffer.alloc(512)), "Unsupported" === this.#A && (this.#A = "0"), !(e.length >= t + 512)) throw new Error("need 512 bytes for header");
            let r = this.ctime || this.atime ? 130 : 155,
              n = Qr(this.path || "", r),
              s = n[0],
              o = n[1];
            this.needPax = !!n[2], this.needPax = pn(e, t, 100, s) || this.needPax, this.needPax = on(e, t + 100, 8, this.mode) || this.needPax, this.needPax = on(e, t + 108, 8, this.uid) || this.needPax, this.needPax = on(e, t + 116, 8, this.gid) || this.needPax, this.needPax = on(e, t + 124, 12, this.size) || this.needPax, this.needPax = un(e, t + 136, 12, this.mtime) || this.needPax, e[t + 156] = Number(this.#A.codePointAt(0)), this.needPax = pn(e, t + 157, 100, this.linkpath) || this.needPax, e.write("ustar\x0000", t + 257, 8), this.needPax = pn(e, t + 265, 32, this.uname) || this.needPax, this.needPax = pn(e, t + 297, 32, this.gname) || this.needPax, this.needPax = on(e, t + 329, 8, this.devmaj) || this.needPax, this.needPax = on(e, t + 337, 8, this.devmin) || this.needPax, this.needPax = pn(e, t + 345, r, o) || this.needPax, 0 !== e[t + 475] ? this.needPax = pn(e, t + 345, 155, o) || this.needPax : (this.needPax = pn(e, t + 345, 130, o) || this.needPax, this.needPax = un(e, t + 476, 12, this.atime) || this.needPax, this.needPax = un(e, t + 488, 12, this.ctime) || this.needPax);
            let i = 256;
            for (let r = t; r < t + 148; r++) i += e[r];
            for (let r = t + 156; r < t + 512; r++) i += e[r];
            return this.cksum = i, on(e, t + 148, 8, this.cksum), this.cksumValid = !0, this.needPax;
          }
          get type() {
            return "Unsupported" === this.#A ? this.#A : Vr.get(this.#A);
          }
          get typeKey() {
            return this.#A;
          }
          set type(e) {
            let t = String(Yr.get(e));
            if (Hr(t) || "Unsupported" === t) this.#A = t;else {
              if (!Hr(e)) throw new TypeError("invalid entry type: " + e);
              this.#A = e;
            }
          }
        },
        Qr = (e, t) => {
          let r,
            n = e,
            s = "",
            o = E.posix.parse(e).root || ".";
          if (Buffer.byteLength(n) < 100) r = [n, s, !1];else {
            s = E.posix.dirname(n), n = E.posix.basename(n);
            do {
              Buffer.byteLength(n) <= 100 && Buffer.byteLength(s) <= t ? r = [n, s, !1] : Buffer.byteLength(n) > 100 && Buffer.byteLength(s) <= t ? r = [n.slice(0, 99), s, !0] : (n = E.posix.join(E.posix.basename(s), n), s = E.posix.dirname(s));
            } while (s !== o && void 0 === r);
            r || (r = [e.slice(0, 99), "", !0]);
          }
          return r;
        },
        Xr = (e, t, r) => e.subarray(t, t + r).toString("utf8").replace(/\0.*/, ""),
        en = (e, t, r) => tn(rn(e, t, r)),
        tn = e => void 0 === e ? void 0 : new Date(1e3 * e),
        rn = (e, t, r) => 128 & Number(e[t]) ? (e => {
          let t = e[0],
            r = 128 === t ? jr(e.subarray(1, e.length)) : 255 === t ? Lr(e) : null;
          if (null === r) throw Error("invalid base256 encoding");
          if (!Number.isSafeInteger(r)) throw Error("parsed number outside of javascript safe integer range");
          return r;
        })(e.subarray(t, t + r)) : nn(e, t, r),
        nn = (e, t, r) => (e => isNaN(e) ? void 0 : e)(parseInt(e.subarray(t, t + r).toString("utf8").replace(/\0.*$/, "").trim(), 8)),
        sn = {
          12: 8589934591,
          8: 2097151
        },
        on = (e, t, r, n) => void 0 !== n && (n > sn[r] || n < 0 ? (((e, t) => {
          if (!Number.isSafeInteger(e)) throw Error("cannot encode number outside of javascript safe integer range");
          e < 0 ? $r(e, t) : Fr(e, t);
        })(n, e.subarray(t, t + r)), !0) : (an(e, t, r, n), !1)),
        an = (e, t, r, n) => e.write(cn(n, r), t, r, "ascii"),
        cn = (e, t) => ln(Math.floor(e).toString(8), t),
        ln = (e, t) => (e.length === t - 1 ? e : new Array(t - e.length - 1).join("0") + e + " ") + "\0",
        un = (e, t, r, n) => void 0 !== n && on(e, t, r, n.getTime() / 1e3),
        dn = new Array(156).join("\0"),
        pn = (e, t, r, n) => void 0 !== n && (e.write(n + dn, t, r, "utf8"), n.length !== Buffer.byteLength(n) || n.length > r),
        mn = class e {
          atime;
          mtime;
          ctime;
          charset;
          comment;
          gid;
          uid;
          gname;
          uname;
          linkpath;
          dev;
          ino;
          nlink;
          path;
          size;
          mode;
          global;
          constructor(e, t = !1) {
            this.atime = e.atime, this.charset = e.charset, this.comment = e.comment, this.ctime = e.ctime, this.dev = e.dev, this.gid = e.gid, this.global = t, this.gname = e.gname, this.ino = e.ino, this.linkpath = e.linkpath, this.mtime = e.mtime, this.nlink = e.nlink, this.path = e.path, this.size = e.size, this.uid = e.uid, this.uname = e.uname;
          }
          encode() {
            let e = this.encodeBody();
            if ("" === e) return Buffer.allocUnsafe(0);
            let t = Buffer.byteLength(e),
              r = 512 * Math.ceil(1 + t / 512),
              n = Buffer.allocUnsafe(r);
            for (let e = 0; e < 512; e++) n[e] = 0;
            new Zr({
              path: ("PaxHeader/" + (0, E.basename)(this.path ?? "")).slice(0, 99),
              mode: this.mode || 420,
              uid: this.uid,
              gid: this.gid,
              size: t,
              mtime: this.mtime,
              type: this.global ? "GlobalExtendedHeader" : "ExtendedHeader",
              linkpath: "",
              uname: this.uname || "",
              gname: this.gname || "",
              devmaj: 0,
              devmin: 0,
              atime: this.atime,
              ctime: this.ctime
            }).encode(n), n.write(e, 512, t, "utf8");
            for (let e = t + 512; e < n.length; e++) n[e] = 0;
            return n;
          }
          encodeBody() {
            return this.encodeField("path") + this.encodeField("ctime") + this.encodeField("atime") + this.encodeField("dev") + this.encodeField("ino") + this.encodeField("nlink") + this.encodeField("charset") + this.encodeField("comment") + this.encodeField("gid") + this.encodeField("gname") + this.encodeField("linkpath") + this.encodeField("mtime") + this.encodeField("size") + this.encodeField("uid") + this.encodeField("uname");
          }
          encodeField(e) {
            if (void 0 === this[e]) return "";
            let t = this[e],
              r = " " + ("dev" === e || "ino" === e || "nlink" === e ? "SCHILY." : "") + e + "=" + (t instanceof Date ? t.getTime() / 1e3 : t) + "\n",
              n = Buffer.byteLength(r),
              s = Math.floor(Math.log(n) / Math.log(10)) + 1;
            return n + s >= Math.pow(10, s) && (s += 1), s + n + r;
          }
          static parse(t, r, n = !1) {
            return new e(hn(fn(t), r), n);
          }
        },
        hn = (e, t) => t ? Object.assign({}, t, e) : e,
        fn = e => e.replace(/\n$/, "").split("\n").reduce(gn, Object.create(null)),
        gn = (e, t) => {
          let r = parseInt(t, 10);
          if (r !== Buffer.byteLength(t) + 1) return e;
          let n = (t = t.slice((r + " ").length)).split("="),
            s = n.shift();
          if (!s) return e;
          let o = s.replace(/^SCHILY\.(dev|ino|nlink)/, "$1"),
            i = n.join("=").replace(/\0.*/, "");
          switch (o) {
            case "path":
            case "linkpath":
            case "type":
            case "charset":
            case "comment":
            case "gname":
            case "uname":
              e[o] = i;
              break;
            case "ctime":
            case "atime":
            case "mtime":
              e[o] = new Date(1e3 * Number(i));
              break;
            case "size":
              let t = +i;
              t >= 0 && (e[o] = t);
              break;
            case "gid":
            case "uid":
            case "dev":
            case "ino":
            case "nlink":
            case "mode":
              e[o] = +i;
          }
          return e;
        },
        yn = "win32" !== (process.env.TESTING_TAR_FAKE_PLATFORM || process.platform) ? e => String(e) : e => String(e).replaceAll(/\\/g, "/"),
        wn = class extends Dt {
          extended;
          globalExtended;
          header;
          startBlockSize;
          blockRemain;
          remain;
          type;
          meta = !1;
          ignore = !1;
          path;
          mode;
          uid;
          gid;
          uname;
          gname;
          size = 0;
          mtime;
          atime;
          ctime;
          linkpath;
          dev;
          ino;
          nlink;
          invalid = !1;
          absolute;
          unsupported = !1;
          constructor(e, t, r) {
            switch (super({}), this.pause(), this.extended = t, this.globalExtended = r, this.header = e, this.remain = e.size ?? 0, this.startBlockSize = 512 * Math.ceil(this.remain / 512), this.blockRemain = this.startBlockSize, this.type = e.type, this.type) {
              case "File":
              case "OldFile":
              case "Link":
              case "SymbolicLink":
              case "CharacterDevice":
              case "BlockDevice":
              case "Directory":
              case "FIFO":
              case "ContiguousFile":
              case "GNUDumpDir":
                break;
              case "NextFileHasLongLinkpath":
              case "NextFileHasLongPath":
              case "OldGnuLongPath":
              case "GlobalExtendedHeader":
              case "ExtendedHeader":
              case "OldExtendedHeader":
                this.meta = !0;
                break;
              default:
                this.ignore = !0;
            }
            if (!e.path) throw new Error("no path provided for tar.ReadEntry");
            this.path = yn(e.path), this.mode = e.mode, this.mode && (this.mode = 4095 & this.mode), this.uid = e.uid, this.gid = e.gid, this.uname = e.uname, this.gname = e.gname, this.size = this.remain, this.mtime = e.mtime, this.atime = e.atime, this.ctime = e.ctime, this.linkpath = e.linkpath ? yn(e.linkpath) : void 0, this.uname = e.uname, this.gname = e.gname, t && this.#A(t), r && this.#A(r, !0);
          }
          write(e) {
            let t = e.length;
            if (t > this.blockRemain) throw new Error("writing more to entry than is appropriate");
            let r = this.remain,
              n = this.blockRemain;
            return this.remain = Math.max(0, r - t), this.blockRemain = Math.max(0, n - t), !!this.ignore || (r >= t ? super.write(e) : super.write(e.subarray(0, r)));
          }
          #A(e, t = !1) {
            e.path && (e.path = yn(e.path)), e.linkpath && (e.linkpath = yn(e.linkpath)), Object.assign(this, Object.fromEntries(Object.entries(e).filter(([e, r]) => !(null == r || "path" === e && t))));
          }
        },
        vn = (e, t, r, n = {}) => {
          e.file && (n.file = e.file), e.cwd && (n.cwd = e.cwd), n.code = r instanceof Error && r.code || t, n.tarCode = t, e.strict || !1 === n.recoverable ? r instanceof Error ? e.emit("error", Object.assign(r, n)) : e.emit("error", Object.assign(new Error(`${t}: ${r}`), n)) : (r instanceof Error && (n = Object.assign(r, n), r = r.message), e.emit("warn", t, r, n));
        },
        _n = Buffer.from([31, 139]),
        bn = Buffer.from([40, 181, 47, 253]),
        Sn = Math.max(_n.length, bn.length),
        kn = Symbol("state"),
        In = Symbol("writeEntry"),
        xn = Symbol("readEntry"),
        En = Symbol("nextEntry"),
        Cn = Symbol("processEntry"),
        Tn = Symbol("extendedHeader"),
        Pn = Symbol("globalExtendedHeader"),
        An = Symbol("meta"),
        Jn = Symbol("emitMeta"),
        Rn = Symbol("buffer"),
        Bn = Symbol("queue"),
        Mn = Symbol("ended"),
        qn = Symbol("emittedEnd"),
        On = Symbol("emit"),
        Dn = Symbol("unzip"),
        Nn = Symbol("consumeChunk"),
        Un = Symbol("consumeChunkSub"),
        Fn = Symbol("consumeBody"),
        $n = Symbol("consumeMeta"),
        Ln = Symbol("consumeHeader"),
        jn = Symbol("consuming"),
        Gn = Symbol("bufferConcat"),
        zn = Symbol("maybeEnd"),
        Hn = Symbol("writing"),
        Wn = Symbol("aborted"),
        Kn = Symbol("onDone"),
        Vn = Symbol("sawValidEntry"),
        Yn = Symbol("sawNullBlock"),
        Zn = Symbol("sawEOF"),
        Qn = Symbol("closeStream"),
        Xn = Symbol("compressedBytesRead"),
        es = Symbol("decompressedBytesRead"),
        ts = Symbol("checkDecompressionRatio"),
        rs = () => !0,
        ns = class extends Fe.EventEmitter {
          file;
          strict;
          maxMetaEntrySize;
          filter;
          brotli;
          zstd;
          maxDecompressionRatio;
          writable = !0;
          readable = !1;
          [Bn] = [];
          [Rn];
          [xn];
          [In];
          [kn] = "begin";
          [An] = "";
          [Tn];
          [Pn];
          [Mn] = !1;
          [Dn];
          [Wn] = !1;
          [Vn];
          [Yn] = !1;
          [Zn] = !1;
          [Hn] = !1;
          [jn] = !1;
          [qn] = !1;
          [Xn] = 0;
          [es] = 0;
          constructor(e = {}) {
            super(), this.file = e.file || "", this.on(Kn, () => {
              ("begin" === this[kn] || !1 === this[Vn]) && this.warn("TAR_BAD_ARCHIVE", "Unrecognized archive format");
            }), e.ondone ? this.on(Kn, e.ondone) : this.on(Kn, () => {
              this.emit("prefinish"), this.emit("finish"), this.emit("end");
            }), this.strict = !!e.strict, this.maxDecompressionRatio = "number" == typeof e.maxDecompressionRatio ? e.maxDecompressionRatio : 1e3, this.maxMetaEntrySize = e.maxMetaEntrySize || 1048576, this.filter = "function" == typeof e.filter ? e.filter : rs;
            let t = e.file && (e.file.endsWith(".tar.br") || e.file.endsWith(".tbr"));
            this.brotli = e.gzip || e.zstd || void 0 === e.brotli ? !!t && void 0 : e.brotli;
            let r = e.file && (e.file.endsWith(".tar.zst") || e.file.endsWith(".tzst"));
            this.zstd = e.gzip || e.brotli || void 0 === e.zstd ? !!r || void 0 : e.zstd, this.on("end", () => this[Qn]()), "function" == typeof e.onwarn && this.on("warn", e.onwarn), "function" == typeof e.onReadEntry && this.on("entry", e.onReadEntry);
          }
          warn(e, t, r = {}) {
            vn(this, e, t, r);
          }
          [Ln](e, t) {
            let r;
            void 0 === this[Vn] && (this[Vn] = !1);
            try {
              r = new Zr(e, t, this[Tn], this[Pn]);
            } catch (e) {
              return this.warn("TAR_ENTRY_INVALID", e);
            }
            if (r.nullBlock) this[Yn] ? (this[Zn] = !0, "begin" === this[kn] && (this[kn] = "header"), this[On]("eof")) : (this[Yn] = !0, this[On]("nullBlock"));else if (this[Yn] = !1, r.cksumValid) {
              if (r.path) {
                let e = r.type;
                if (/^(Symbolic)?Link$/.test(e) && !r.linkpath) this.warn("TAR_ENTRY_INVALID", "linkpath required", {
                  header: r
                });else if (/^(Symbolic)?Link$/.test(e) || /^(Global)?ExtendedHeader$/.test(e) || !r.linkpath) {
                  let e = this[In] = new wn(r, this[Tn], this[Pn]);
                  if (!this[Vn]) if (e.remain) {
                    let t = () => {
                      e.invalid || (this[Vn] = !0);
                    };
                    e.on("end", t);
                  } else this[Vn] = !0;
                  e.meta ? e.size > this.maxMetaEntrySize ? (e.ignore = !0, this[On]("ignoredEntry", e), this[kn] = "ignore", e.resume()) : e.size > 0 && (this[An] = "", e.on("data", e => this[An] += e), this[kn] = "meta") : (this[Tn] = void 0, e.ignore = e.ignore || !this.filter(e.path, e), e.ignore ? (this[On]("ignoredEntry", e), this[kn] = e.remain ? "ignore" : "header", e.resume()) : (e.remain ? this[kn] = "body" : (this[kn] = "header", e.end()), this[xn] ? this[Bn].push(e) : (this[Bn].push(e), this[En]())));
                } else this.warn("TAR_ENTRY_INVALID", "linkpath forbidden", {
                  header: r
                });
              } else this.warn("TAR_ENTRY_INVALID", "path is required", {
                header: r
              });
            } else this.warn("TAR_ENTRY_INVALID", "checksum failure", {
              header: r
            });
          }
          [Qn]() {
            queueMicrotask(() => this.emit("close"));
          }
          [Cn](e) {
            let t = !0;
            if (e) {
              if (Array.isArray(e)) {
                let [t, ...r] = e;
                this.emit(t, ...r);
              } else this[xn] = e, this.emit("entry", e), e.emittedEnd || (e.on("end", () => this[En]()), t = !1);
            } else this[xn] = void 0, t = !1;
            return t;
          }
          [En]() {
            do {} while (this[Cn](this[Bn].shift()));
            if (0 === this[Bn].length) {
              let e = this[xn];
              !e || e.flowing || e.size === e.remain ? this[Hn] || this.emit("drain") : e.once("drain", () => this.emit("drain"));
            }
          }
          [Fn](e, t) {
            let r = this[In];
            if (!r) throw new Error("attempt to consume body without entry??");
            let n = r.blockRemain ?? 0,
              s = n >= e.length && 0 === t ? e : e.subarray(t, t + n);
            return r.write(s), r.blockRemain || (this[kn] = "header", this[In] = void 0, r.end()), s.length;
          }
          [$n](e, t) {
            let r = this[In],
              n = this[Fn](e, t);
            return !this[In] && r && this[Jn](r), n;
          }
          [On](e, t, r) {
            0 !== this[Bn].length || this[xn] ? this[Bn].push([e, t, r]) : this.emit(e, t, r);
          }
          [Jn](e) {
            switch (this[On]("meta", this[An]), e.type) {
              case "ExtendedHeader":
              case "OldExtendedHeader":
                this[Tn] = mn.parse(this[An], this[Tn], !1);
                break;
              case "GlobalExtendedHeader":
                this[Pn] = mn.parse(this[An], this[Pn], !0);
                break;
              case "NextFileHasLongPath":
              case "OldGnuLongPath":
                {
                  let e = this[Tn] ?? Object.create(null);
                  this[Tn] = e, e.path = this[An].replace(/\0.*/, "");
                  break;
                }
              case "NextFileHasLongLinkpath":
                {
                  let e = this[Tn] || Object.create(null);
                  this[Tn] = e, e.linkpath = this[An].replace(/\0.*/, "");
                  break;
                }
              default:
                throw new Error("unknown meta: " + e.type);
            }
          }
          abort(e) {
            if (!this[Wn]) {
              if (this[Dn]) {
                let e = this[Dn];
                e.write = () => !0, e.end = () => e, e.emit = () => !1, e.destroy?.();
              }
              this[Wn] = !0, this.emit("abort", e), this.warn("TAR_ABORT", e, {
                recoverable: !1
              });
            }
          }
          [ts](e) {
            this[es] += e.length;
            let t = this[es] / this[Xn];
            return !(t > this.maxDecompressionRatio) || (this.abort(new Error(`max decompression ratio exceeded: ${t.toFixed(2)} > ${this.maxDecompressionRatio}`)), !1);
          }
          write(e, t, r) {
            if ("function" == typeof t && (r = t, t = void 0), "string" == typeof e && (e = Buffer.from(e, "string" == typeof t ? t : "utf8")), this[Wn]) return r?.(), !1;
            if ((void 0 === this[Dn] || void 0 === this.brotli && !1 === this[Dn]) && e) {
              if (this[Rn] && (e = Buffer.concat([this[Rn], e]), this[Rn] = void 0), e.length < Sn) return this[Rn] = e, r?.(), !0;
              for (let t = 0; void 0 === this[Dn] && t < _n.length; t++) e[t] !== _n[t] && (this[Dn] = !1);
              let t = !1;
              if (!1 === this[Dn] && !1 !== this.zstd) {
                t = !0;
                for (let r = 0; r < bn.length; r++) if (e[r] !== bn[r]) {
                  t = !1;
                  break;
                }
              }
              let n = void 0 === this.brotli && !t;
              if (!1 === this[Dn] && n) if (e.length < 512) {
                if (!this[Mn]) return this[Rn] = e, r?.(), !0;
                this.brotli = !0;
              } else try {
                new Zr(e.subarray(0, 512)), this.brotli = !1;
              } catch {
                this.brotli = !0;
              }
              if (void 0 === this[Dn] || !1 === this[Dn] && (this.brotli || t)) {
                let n = this[Mn];
                this[Mn] = !1, this[Dn] = void 0 === this[Dn] ? new Br({}) : t ? new Ur({}) : new Or({}), this[Dn].on("data", e => {
                  this[ts](e) && this[Nn](e);
                }), this[Dn].on("error", e => {
                  this[Wn] || this.abort(e);
                }), this[Dn].on("end", () => {
                  this[Mn] = !0, this[Nn]();
                }), this[Hn] = !0, this[Xn] += e.length;
                let s = !!this[Dn][n ? "end" : "write"](e);
                return this[Hn] = !1, r?.(), s;
              }
            }
            this[Hn] = !0, this[Dn] ? (this[Xn] += e.length, this[Dn].write(e)) : this[Nn](e), this[Hn] = !1;
            let n = !(this[Bn].length > 0) && (!this[xn] || this[xn].flowing);
            return !n && 0 === this[Bn].length && this[xn]?.once("drain", () => this.emit("drain")), r?.(), n;
          }
          [Gn](e) {
            e && !this[Wn] && (this[Rn] = this[Rn] ? Buffer.concat([this[Rn], e]) : e);
          }
          [zn]() {
            if (this[Mn] && !this[qn] && !this[Wn] && !this[jn]) {
              this[qn] = !0;
              let e = this[In];
              if (e?.blockRemain) {
                let t = this[Rn] ? this[Rn].length : 0;
                this.warn("TAR_BAD_ARCHIVE", `Truncated input (needed ${e.blockRemain} more bytes, only ${t} available)`, {
                  entry: e
                }), this[Rn] && e.write(this[Rn]), e.end();
              }
              this[On](Kn);
            }
          }
          [Nn](e) {
            if (this[jn] && e) this[Gn](e);else if (e || this[Rn]) {
              if (e) {
                if (this[jn] = !0, this[Rn]) {
                  this[Gn](e);
                  let t = this[Rn];
                  this[Rn] = void 0, this[Un](t);
                } else this[Un](e);
                for (; this[Rn] && this[Rn]?.length >= 512 && !this[Wn] && !this[Zn];) {
                  let e = this[Rn];
                  this[Rn] = void 0, this[Un](e);
                }
                this[jn] = !1;
              }
            } else this[zn]();
            (!this[Rn] || this[Mn]) && this[zn]();
          }
          [Un](e) {
            let t = 0,
              r = e.length;
            for (; t + 512 <= r && !this[Wn] && !this[Zn];) switch (this[kn]) {
              case "begin":
              case "header":
                this[Ln](e, t), t += 512;
                break;
              case "ignore":
              case "body":
                t += this[Fn](e, t);
                break;
              case "meta":
                t += this[$n](e, t);
                break;
              default:
                throw new Error("invalid state: " + this[kn]);
            }
            t < r && (this[Rn] = this[Rn] ? Buffer.concat([e.subarray(t), this[Rn]]) : e.subarray(t));
          }
          end(e, t, r) {
            return "function" == typeof e && (r = e, t = void 0, e = void 0), "function" == typeof t && (r = t, t = void 0), "string" == typeof e && (e = Buffer.from(e, t)), r && this.once("finish", r), this[Wn] || (this[Dn] ? (e && (this[Xn] += e.length, this[Dn].write(e)), this[Dn].end()) : (this[Mn] = !0, (void 0 === this.brotli || void 0 === this.zstd) && (e = e || Buffer.alloc(0)), e && this.write(e), this[zn]())), this;
          }
        },
        ss = e => {
          let t = e.length - 1,
            r = -1;
          for (; t > -1 && "/" === e.charAt(t);) r = t, t--;
          return -1 === r ? e : e.slice(0, r);
        },
        os = (e, t) => {
          let r = new Map(t.map(e => [ss(e), !0])),
            n = e.filter,
            s = (e, t = "", n = 0) => {
              if (n >= 100) return r.set(e, !1), !1;
              let o,
                i = t || (0, ze.parse)(e).root || ".";
              if (e === i) o = !1;else {
                let t = r.get(e);
                o = void 0 !== t ? t : s((0, ze.dirname)(e), i, n + 1);
              }
              return r.set(e, o), o;
            };
          e.filter = n ? (e, t) => n(e, t) && s(ss(e)) : e => s(ss(e));
        },
        is = _r(e => {
          let t,
            r = new ns(e),
            n = e.file;
          try {
            t = Ge.openSync(n, "r");
            let s = Ge.fstatSync(t),
              o = e.maxReadSize || 16777216;
            if (s.size < o) {
              let e = Buffer.allocUnsafe(s.size),
                n = Ge.readSync(t, e, 0, s.size, 0);
              r.end(n === e.byteLength ? e : e.subarray(0, n));
            } else {
              let e = 0,
                n = Buffer.allocUnsafe(o);
              for (; e < s.size;) {
                let s = Ge.readSync(t, n, 0, o, e);
                if (0 === s) break;
                e += s, r.write(n.subarray(0, s));
              }
              r.end();
            }
          } finally {
            if ("number" == typeof t) try {
              Ge.closeSync(t);
            } catch {}
          }
        }, (e, t) => {
          let r = new ns(e),
            n = e.maxReadSize || 16777216,
            s = e.file;
          return new Promise((e, t) => {
            r.on("error", t), r.on("end", e), Ge.stat(s, (e, o) => {
              if (e) t(e);else {
                let e = new mr(s, {
                  readSize: n,
                  size: o.size
                });
                e.on("error", t), e.pipe(r);
              }
            });
          });
        }, e => new ns(e), e => new ns(e), (e, t) => {
          t?.length && os(e, t), e.noResume || (e => {
            let t = e.onReadEntry;
            e.onReadEntry = t ? e => {
              t(e), e.resume();
            } : e => e.resume();
          })(e);
        }),
        as = (e, t, r) => (e &= 4095, r && (e = -19 & e | 384), t && (256 & e && (e |= 64), 32 & e && (e |= 8), 4 & e && (e |= 1)), e),
        {
          isAbsolute: cs,
          parse: ls
        } = E.win32,
        us = e => {
          let t = "",
            r = ls(e);
          for (; cs(e) || r.root;) {
            let n = "/" === e.charAt(0) && "//?/" !== e.slice(0, 4) ? "/" : r.root;
            e = e.slice(n.length), t += n, r = ls(e);
          }
          return [t, e];
        },
        ds = ["|", "<", ">", "?", ":"],
        ps = ds.map(e => String.fromCodePoint(61440 + Number(e.codePointAt(0)))),
        ms = new Map(ds.map((e, t) => [e, ps[t]])),
        hs = new Map(ps.map((e, t) => [e, ds[t]])),
        fs = e => ds.reduce((e, t) => e.split(t).join(ms.get(t)), e),
        gs = (e, t) => t ? (e = yn(e).replace(/^\.(\/|$)/, ""), ss(t) + "/" + e) : yn(e),
        ys = Symbol("process"),
        ws = Symbol("file"),
        vs = Symbol("directory"),
        _s = Symbol("symlink"),
        bs = Symbol("hardlink"),
        Ss = Symbol("header"),
        ks = Symbol("read"),
        Is = Symbol("lstat"),
        xs = Symbol("onlstat"),
        Es = Symbol("onread"),
        Cs = Symbol("onreadlink"),
        Ts = Symbol("openfile"),
        Ps = Symbol("onopenfile"),
        As = Symbol("close"),
        Js = Symbol("mode"),
        Rs = Symbol("awaitDrain"),
        Bs = Symbol("ondrain"),
        Ms = Symbol("prefix")