Sne = e => Tne.has(e),
        xne = e => Ene.has(e),
        kne = new Set(["0", "", "1", "2", "3", "4", "5", "6", "7", "D"]),
        Tne = new Map([["0", "File"], ["", "OldFile"], ["1", "Link"], ["2", "SymbolicLink"], ["3", "CharacterDevice"], ["4", "BlockDevice"], ["5", "Directory"], ["6", "FIFO"], ["7", "ContiguousFile"], ["g", "GlobalExtendedHeader"], ["x", "ExtendedHeader"], ["A", "SolarisACL"], ["D", "GNUDumpDir"], ["I", "Inode"], ["K", "NextFileHasLongLinkpath"], ["L", "NextFileHasLongPath"], ["M", "ContinuationFile"], ["N", "OldGnuLongPath"], ["S", "SparseFile"], ["V", "TapeVolumeHeader"], ["X", "OldExtendedHeader"]]),
        Ene = new Map(Array.from(Tne).map(e => [e[1], e[0]])),
        Cne = class {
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
          #R = "Unsupported";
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
            Buffer.isBuffer(e) ? this.decode(e, t || 0, r, n) : e && this.#O(e);
          }
          decode(e, t, r, n) {
            if (t || (t = 0), !(e && e.length >= t + 512)) throw new Error("need 512 bytes for header");
            let o = Ane(e, t + 156, 1),
              s = kne.has(o),
              i = s ? r : void 0,
              a = s ? n : void 0;
            if (this.path = i?.path ?? Ane(e, t, 100), this.mode = i?.mode ?? a?.mode ?? Rne(e, t + 100, 8), this.uid = i?.uid ?? a?.uid ?? Rne(e, t + 108, 8), this.gid = i?.gid ?? a?.gid ?? Rne(e, t + 116, 8), this.size = void 0 === (l = i?.size ?? a?.size ?? Rne(e, t + 124, 12)) || l < 0 ? void 0 : l, this.mtime = i?.mtime ?? a?.mtime ?? Pne(e, t + 136, 12), this.cksum = Rne(e, t + 148, 12), a && this.#O(a, !0), i && this.#O(i), Sne(o) && (this.#R = o || "0"), "0" === this.#R && "/" === this.path.slice(-1) && (this.#R = "5"), "5" === this.#R && (this.size = 0), this.linkpath = Ane(e, t + 157, 100), "ustar\x0000" === e.subarray(t + 257, t + 265).toString()) if (this.uname = i?.uname ?? a?.uname ?? Ane(e, t + 265, 32), this.gname = i?.gname ?? a?.gname ?? Ane(e, t + 297, 32), this.devmaj = i?.devmaj ?? a?.devmaj ?? Rne(e, t + 329, 8) ?? 0, this.devmin = i?.devmin ?? a?.devmin ?? Rne(e, t + 337, 8) ?? 0, 0 !== e[t + 475]) {
              let r = Ane(e, t + 345, 155);
              this.path = r + "/" + this.path;
            } else {
              let o = Ane(e, t + 345, 130);
              o && (this.path = o + "/" + this.path), this.atime = r?.atime ?? n?.atime ?? Pne(e, t + 476, 12), this.ctime = r?.ctime ?? n?.ctime ?? Pne(e, t + 488, 12);
            }
            var l;
            let c = 256;
            for (let r = t; r < t + 148; r++) c += e[r];
            for (let r = t + 156; r < t + 512; r++) c += e[r];
            this.cksumValid = c === this.cksum, void 0 === this.cksum && 256 === c && (this.nullBlock = !0);
          }
          #O(e, t = !1) {
            Object.assign(this, Object.fromEntries(Object.entries(e).filter(([e, r]) => !(null == r || "size" === e && Number(r) < 0 || "path" === e && t || "linkpath" === e && t || "global" === e))));
          }
          encode(e, t = 0) {
            if (e || (e = this.block = Buffer.alloc(512)), "Unsupported" === this.#R && (this.#R = "0"), !(e.length >= t + 512)) throw new Error("need 512 bytes for header");
            let r = this.ctime || this.atime ? 130 : 155,
              n = Ine(this.path || "", r),
              o = n[0],
              s = n[1];
            this.needPax = !!n[2], this.needPax = qne(e, t, 100, o) || this.needPax, this.needPax = Nne(e, t + 100, 8, this.mode) || this.needPax, this.needPax = Nne(e, t + 108, 8, this.uid) || this.needPax, this.needPax = Nne(e, t + 116, 8, this.gid) || this.needPax, this.needPax = Nne(e, t + 124, 12, this.size) || this.needPax, this.needPax = Bne(e, t + 136, 12, this.mtime) || this.needPax, e[t + 156] = Number(this.#R.codePointAt(0)), this.needPax = qne(e, t + 157, 100, this.linkpath) || this.needPax, e.write("ustar\x0000", t + 257, 8), this.needPax = qne(e, t + 265, 32, this.uname) || this.needPax, this.needPax = qne(e, t + 297, 32, this.gname) || this.needPax, this.needPax = Nne(e, t + 329, 8, this.devmaj) || this.needPax, this.needPax = Nne(e, t + 337, 8, this.devmin) || this.needPax, this.needPax = qne(e, t + 345, r, s) || this.needPax, 0 !== e[t + 475] ? this.needPax = qne(e, t + 345, 155, s) || this.needPax : (this.needPax = qne(e, t + 345, 130, s) || this.needPax, this.needPax = Bne(e, t + 476, 12, this.atime) || this.needPax, this.needPax = Bne(e, t + 488, 12, this.ctime) || this.needPax);
            let i = 256;
            for (let r = t; r < t + 148; r++) i += e[r];
            for (let r = t + 156; r < t + 512; r++) i += e[r];
            return this.cksum = i, Nne(e, t + 148, 8, this.cksum), this.cksumValid = !0, this.needPax;
          }
          get type() {
            return "Unsupported" === this.#R ? this.#R : Tne.get(this.#R);
          }
          get typeKey() {
            return this.#R;
          }
          set type(e) {
            let t = String(Ene.get(e));
            if (Sne(t) || "Unsupported" === t) this.#R = t;else {
              if (!Sne(e)) throw new TypeError("invalid entry type: " + e);
              this.#R = e;
            }
          }
        },
        Ine = (e, t) => {
          let r,
            n = e,
            o = "",
            s = xn.posix.parse(e).root || ".";
          if (Buffer.byteLength(n) < 100) r = [n, o, !1];else {
            o = xn.posix.dirname(n), n = xn.posix.basename(n);
            do {
              Buffer.byteLength(n) <= 100 && Buffer.byteLength(o) <= t ? r = [n, o, !1] : Buffer.byteLength(n) > 100 && Buffer.byteLength(o) <= t ? r = [n.slice(0, 99), o, !0] : (n = xn.posix.join(xn.posix.basename(o), n), o = xn.posix.dirname(o));
            } while (o !== s && void 0 === r);
            r || (r = [e.slice(0, 99), "", !0]);
          }
          return r;
        },
        Ane = (e, t, r) => e.subarray(t, t + r).toString("utf8").replace(/\0.*/, ""),
        Pne = (e, t, r) => Mne(Rne(e, t, r)),
        Mne = e => void 0 === e ? void 0 : new Date(1e3 * e),
        Rne = (e, t, r) => 128 & Number(e[t]) ? (e => {
          let t = e[0],
            r = 128 === t ? wne(e.subarray(1, e.length)) : 255 === t ? vne(e) : null;
          if (null === r) throw Error("invalid base256 encoding");
          if (!Number.isSafeInteger(r)) throw Error("parsed number outside of javascript safe integer range");
          return r;
        })(e.subarray(t, t + r)) : One(e, t, r),
        One = (e, t, r) => (e => isNaN(e) ? void 0 : e)(parseInt(e.subarray(t, t + r).toString("utf8").replace(/\0.*$/, "").trim(), 8)),
        Dne = {
          12: 8589934591,
          8: 2097151
        },
        Nne = (e, t, r, n) => void 0 !== n && (n > Dne[r] || n < 0 ? (((e, t) => {
          if (!Number.isSafeInteger(e)) throw Error("cannot encode number outside of javascript safe integer range");
          e < 0 ? yne(e, t) : gne(e, t);
        })(n, e.subarray(t, t + r)), !0) : (Fne(e, t, r, n), !1)),
        Fne = (e, t, r, n) => e.write(Lne(n, r), t, r, "ascii"),
        Lne = (e, t) => Une(Math.floor(e).toString(8), t),
        Une = (e, t) => (e.length === t - 1 ? e : new Array(t - e.length - 1).join("0") + e + " ") + "\0",
        Bne = (e, t, r, n) => void 0 !== n && Nne(e, t, r, n.getTime() / 1e3),
        $ne = new Array(156).join("\0"),
        qne = (e, t, r, n) => void 0 !== n && (e.write(n + $ne, t, r, "utf8"), n.length !== Buffer.byteLength(n) || n.length > r),
        jne = class e {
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
            new Cne({
              path: ("PaxHeader/" + (0, xn.basename)(this.path ?? "")).slice(0, 99),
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
              o = Math.floor(Math.log(n) / Math.log(10)) + 1;
            return n + o >= Math.pow(10, o) && (o += 1), o + n + r;
          }
          static parse(t, r, n = !1) {
            return new e(Jne(zne(t), r), n);
          }
        },
        Jne = (e, t) => t ? Object.assign({}, t, e) : e,
        zne = e => e.replace(/\n$/, "").split("\n").reduce(Hne, Object.create(null)),
        Hne = (e, t) => {
          let r = parseInt(t, 10);
          if (r !== Buffer.byteLength(t) + 1) return e;
          let n = (t = t.slice((r + " ").length)).split("="),
            o = n.shift();
          if (!o) return e;
          let s = o.replace(/^SCHILY\.(dev|ino|nlink)/, "$1"),
            i = n.join("=").replace(/\0.*/, "");
          switch (s) {
            case "path":
            case "linkpath":
            case "type":
            case "charset":
            case "comment":
            case "gname":
            case "uname":
              e[s] = i;
              break;
            case "ctime":
            case "atime":
            case "mtime":
              e[s] = new Date(1e3 * Number(i));
              break;
            case "size":
              let t = +i;
              t >= 0 && (e[s] = t);
              break;
            case "gid":
            case "uid":
            case "dev":
            case "ino":
            case "nlink":
            case "mode":
              e[s] = +i;
          }
          return e;
        },
        Wne = "win32" !== (process.env.TESTING_TAR_FAKE_PLATFORM || process.platform) ? e => String(e) : e => String(e).replaceAll(/\\/g, "/"),
        Gne = class extends hre {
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
            this.path = Wne(e.path), this.mode = e.mode, this.mode && (this.mode = 4095 & this.mode), this.uid = e.uid, this.gid = e.gid, this.uname = e.uname, this.gname = e.gname, this.size = this.remain, this.mtime = e.mtime, this.atime = e.atime, this.ctime = e.ctime, this.linkpath = e.linkpath ? Wne(e.linkpath) : void 0, this.uname = e.uname, this.gname = e.gname, t && this.#R(t), r && this.#R(r, !0);
          }
          write(e) {
            let t = e.length;
            if (t > this.blockRemain) throw new Error("writing more to entry than is appropriate");
            let r = this.remain,
              n = this.blockRemain;
            return this.remain = Math.max(0, r - t), this.blockRemain = Math.max(0, n - t), !!this.ignore || (r >= t ? super.write(e) : super.write(e.subarray(0, r)));
          }
          #R(e, t = !1) {
            e.path && (e.path = Wne(e.path)), e.linkpath && (e.linkpath = Wne(e.linkpath)), Object.assign(this, Object.fromEntries(Object.entries(e).filter(([e, r]) => !(null == r || "path" === e && t))));
          }
        },
        Yne = (e, t, r, n = {}) => {
          e.file && (n.file = e.file), e.cwd && (n.cwd = e.cwd), n.code = r instanceof Error && r.code || t, n.tarCode = t, e.strict || !1 === n.recoverable ? r instanceof Error ? e.emit("error", Object.assign(r, n)) : e.emit("error", Object.assign(new Error(`${t}: ${r}`), n)) : (r instanceof Error && (n = Object.assign(r, n), r = r.message), e.emit("warn", t, r, n));
        },
        Vne = Buffer.from([31, 139]),
        Kne = Buffer.from([40, 181, 47, 253]),
        Zne = Math.max(Vne.length, Kne.length),
        Xne = Symbol("state"),
        Qne = Symbol("writeEntry"),
        eoe = Symbol("readEntry"),
        toe = Symbol("nextEntry"),
        roe = Symbol("processEntry"),
        noe = Symbol("extendedHeader"),
        ooe = Symbol("globalExtendedHeader"),
        soe = Symbol("meta"),
        ioe = Symbol("emitMeta"),
        aoe = Symbol("buffer"),
        loe = Symbol("queue"),
        coe = Symbol("ended"),
        uoe = Symbol("emittedEnd"),
        doe = Symbol("emit"),
        poe = Symbol("unzip"),
        hoe = Symbol("consumeChunk"),
        moe = Symbol("consumeChunkSub"),
        foe = Symbol("consumeBody"),
        goe = Symbol("consumeMeta"),
        yoe = Symbol("consumeHeader"),
        voe = Symbol("consuming"),
        woe = Symbol("bufferConcat"),
        boe = Symbol("maybeEnd"),
        _oe = Symbol("writing"),
        Soe = Symbol("aborted"),
        xoe = Symbol("onDone"),
        koe = Symbol("sawValidEntry"),
        Toe = Symbol("sawNullBlock"),
        Eoe = Symbol("sawEOF"),
        Coe = Symbol("closeStream"),
        Ioe = Symbol("compressedBytesRead"),
        Aoe = Symbol("decompressedBytesRead"),
        Poe = Symbol("checkDecompressionRatio"),
        Moe = () => !0,
        Roe = class extends yte.EventEmitter {
          file;
          strict;
          maxMetaEntrySize;
          filter;
          brotli;
          zstd;
          maxDecompressionRatio;
          writable = !0;
          readable = !1;
          [loe] = [];
          [aoe];
          [eoe];
          [Qne];
          [Xne] = "begin";
          [soe] = "";
          [noe];
          [ooe];
          [coe] = !1;
          [poe];
          [Soe] = !1;
          [koe];
          [Toe] = !1;
          [Eoe] = !1;
          [_oe] = !1;
          [voe] = !1;
          [uoe] = !1;
          [Ioe] = 0;
          [Aoe] = 0;
          constructor(e = {}) {
            super(), this.file = e.file || "", this.on(xoe, () => {
              ("begin" === this[Xne] || !1 === this[koe]) && this.warn("TAR_BAD_ARCHIVE", "Unrecognized archive format");
            }), e.ondone ? this.on(xoe, e.ondone) : this.on(xoe, () => {
              this.emit("prefinish"), this.emit("finish"), this.emit("end");
            }), this.strict = !!e.strict, this.maxDecompressionRatio = "number" == typeof e.maxDecompressionRatio ? e.maxDecompressionRatio : 1e3, this.maxMetaEntrySize = e.maxMetaEntrySize || 1048576, this.filter = "function" == typeof e.filter ? e.filter : Moe;
            let t = e.file && (e.file.endsWith(".tar.br") || e.file.endsWith(".tbr"));
            this.brotli = e.gzip || e.zstd || void 0 === e.brotli ? !!t && void 0 : e.brotli;
            let r = e.file && (e.file.endsWith(".tar.zst") || e.file.endsWith(".tzst"));
            this.zstd = e.gzip || e.brotli || void 0 === e.zstd ? !!r || void 0 : e.zstd, this.on("end", () => this[Coe]()), "function" == typeof e.onwarn && this.on("warn", e.onwarn), "function" == typeof e.onReadEntry && this.on("entry", e.onReadEntry);
          }
          warn(e, t, r = {}) {
            Yne(this, e, t, r);
          }
          [yoe](e, t) {
            let r;
            void 0 === this[koe] && (this[koe] = !1);
            try {
              r = new Cne(e, t, this[noe], this[ooe]);
            } catch (e) {
              return this.warn("TAR_ENTRY_INVALID", e);
            }
            if (r.nullBlock) this[Toe] ? (this[Eoe] = !0, "begin" === this[Xne] && (this[Xne] = "header"), this[doe]("eof")) : (this[Toe] = !0, this[doe]("nullBlock"));else if (this[Toe] = !1, r.cksumValid) {
              if (r.path) {
                let e = r.type;
                if (/^(Symbolic)?Link$/.test(e) && !r.linkpath) this.warn("TAR_ENTRY_INVALID", "linkpath required", {
                  header: r
                });else if (/^(Symbolic)?Link$/.test(e) || /^(Global)?ExtendedHeader$/.test(e) || !r.linkpath) {
                  let e = this[Qne] = new Gne(r, this[noe], this[ooe]);
                  if (!this[koe]) if (e.remain) {
                    let t = () => {
                      e.invalid || (this[koe] = !0);
                    };
                    e.on("end", t);
                  } else this[koe] = !0;
                  e.meta ? e.size > this.maxMetaEntrySize ? (e.ignore = !0, this[doe]("ignoredEntry", e), this[Xne] = "ignore", e.resume()) : e.size > 0 && (this[soe] = "", e.on("data", e => this[soe] += e), this[Xne] = "meta") : (this[noe] = void 0, e.ignore = e.ignore || !this.filter(e.path, e), e.ignore ? (this[doe]("ignoredEntry", e), this[Xne] = e.remain ? "ignore" : "header", e.resume()) : (e.remain ? this[Xne] = "body" : (this[Xne] = "header", e.end()), this[eoe] ? this[loe].push(e) : (this[loe].push(e), this[toe]())));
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
          [Coe]() {
            queueMicrotask(() => this.emit("close"));
          }
          [roe](e) {
            let t = !0;
            if (e) {
              if (Array.isArray(e)) {
                let [t, ...r] = e;
                this.emit(t, ...r);
              } else this[eoe] = e, this.emit("entry", e), e.emittedEnd || (e.on("end", () => this[toe]()), t = !1);
            } else this[eoe] = void 0, t = !1;
            return t;
          }
          [toe]() {
            do {} while (this[roe](this[loe].shift()));
            if (0 === this[loe].length) {
              let e = this[eoe];
              !e || e.flowing || e.size === e.remain ? this[_oe] || this.emit("drain") : e.once("drain", () => this.emit("drain"));
            }
          }
          [foe](e, t) {
            let r = this[Qne];
            if (!r) throw new Error("attempt to consume body without entry??");
            let n = r.blockRemain ?? 0,
              o = n >= e.length && 0 === t ? e : e.subarray(t, t + n);
            return r.write(o), r.blockRemain || (this[Xne] = "header", this[Qne] = void 0, r.end()), o.length;
          }
          [goe](e, t) {
            let r = this[Qne],
              n = this[foe](e, t);
            return !this[Qne] && r && this[ioe](r), n;
          }
          [doe](e, t, r) {
            0 !== this[loe].length || this[eoe] ? this[loe].push([e, t, r]) : this.emit(e, t, r);
          }
          [ioe](e) {
            switch (this[doe]("meta", this[soe]), e.type) {
              case "ExtendedHeader":
              case "OldExtendedHeader":
                this[noe] = jne.parse(this[soe], this[noe], !1);
                break;
              case "GlobalExtendedHeader":
                this[ooe] = jne.parse(this[soe], this[ooe], !0);
                break;
              case "NextFileHasLongPath":
              case "OldGnuLongPath":
                {
                  let e = this[noe] ?? Object.create(null);
                  this[noe] = e, e.path = this[soe].replace(/\0.*/, "");
                  break;
                }
              case "NextFileHasLongLinkpath":
                {
                  let e = this[noe] || Object.create(null);
                  this[noe] = e, e.linkpath = this[soe].replace(/\0.*/, "");
                  break;
                }
              default:
                throw new Error("unknown meta: " + e.type);
            }
          }
          abort(e) {
            if (!this[Soe]) {
              if (this[poe]) {
                let e = this[poe];
                e.write = () => !0, e.end = () => e, e.emit = () => !1, e.destroy?.();
              }
              this[Soe] = !0, this.emit("abort", e), this.warn("TAR_ABORT", e, {
                recoverable: !1
              });
            }
          }
          [Poe](e) {
            this[Aoe] += e.length;
            let t = this[Aoe] / this[Ioe];
            return !(t > this.maxDecompressionRatio) || (this.abort(new Error(`max decompression ratio exceeded: ${t.toFixed(2)} > ${this.maxDecompressionRatio}`)), !1);
          }
          write(e, t, r) {
            if ("function" == typeof t && (r = t, t = void 0), "string" == typeof e && (e = Buffer.from(e, "string" == typeof t ? t : "utf8")), this[Soe]) return r?.(), !1;
            if ((void 0 === this[poe] || void 0 === this.brotli && !1 === this[poe]) && e) {
              if (this[aoe] && (e = Buffer.concat([this[aoe], e]), this[aoe] = void 0), e.length < Zne) return this[aoe] = e, r?.(), !0;
              for (let t = 0; void 0 === this[poe] && t < Vne.length; t++) e[t] !== Vne[t] && (this[poe] = !1);
              let t = !1;
              if (!1 === this[poe] && !1 !== this.zstd) {
                t = !0;
                for (let r = 0; r < Kne.length; r++) if (e[r] !== Kne[r]) {
                  t = !1;
                  break;
                }
              }
              let n = void 0 === this.brotli && !t;
              if (!1 === this[poe] && n) if (e.length < 512) {
                if (!this[coe]) return this[aoe] = e, r?.(), !0;
                this.brotli = !0;
              } else try {
                new Cne(e.subarray(0, 512)), this.brotli = !1;
              } catch {
                this.brotli = !0;
              }
              if (void 0 === this[poe] || !1 === this[poe] && (this.brotli || t)) {
                let n = this[coe];
                this[coe] = !1, this[poe] = void 0 === this[poe] ? new cne({}) : t ? new fne({}) : new pne({}), this[poe].on("data", e => {
                  this[Poe](e) && this[hoe](e);
                }), this[poe].on("error", e => {
                  this[Soe] || this.abort(e);
                }), this[poe].on("end", () => {
                  this[coe] = !0, this[hoe]();
                }), this[_oe] = !0, this[Ioe] += e.length;
                let o = !!this[poe][n ? "end" : "write"](e);
                return this[_oe] = !1, r?.(), o;
              }
            }
            this[_oe] = !0, this[poe] ? (this[Ioe] += e.length, this[poe].write(e)) : this[hoe](e), this[_oe] = !1;
            let n = !(this[loe].length > 0) && (!this[eoe] || this[eoe].flowing);
            return !n && 0 === this[loe].length && this[eoe]?.once("drain", () => this.emit("drain")), r?.(), n;
          }
          [woe](e) {
            e && !this[Soe] && (this[aoe] = this[aoe] ? Buffer.concat([this[aoe], e]) : e);
          }
          [boe]() {
            if (this[coe] && !this[uoe] && !this[Soe] && !this[voe]) {
              this[uoe] = !0;
              let e = this[Qne];
              if (e?.blockRemain) {
                let t = this[aoe] ? this[aoe].length : 0;
                this.warn("TAR_BAD_ARCHIVE", `Truncated input (needed ${e.blockRemain} more bytes, only ${t} available)`, {
                  entry: e
                }), this[aoe] && e.write(this[aoe]), e.end();
              }
              this[doe](xoe);
            }
          }
          [hoe](e) {
            if (this[voe] && e) this[woe](e);else if (e || this[aoe]) {
              if (e) {
                if (this[voe] = !0, this[aoe]) {
                  this[woe](e);
                  let t = this[aoe];
                  this[aoe] = void 0, this[moe](t);
                } else this[moe](e);
                for (; this[aoe] && this[aoe]?.length >= 512 && !this[Soe] && !this[Eoe];) {
                  let e = this[aoe];
                  this[aoe] = void 0, this[moe](e);
                }
                this[voe] = !1;
              }
            } else this[boe]();
            (!this[aoe] || this[coe]) && this[boe]();
          }
          [moe](e) {
            let t = 0,
              r = e.length;
            for (; t + 512 <= r && !this[Soe] && !this[Eoe];) switch (this[Xne]) {
              case "begin":
              case "header":
                this[yoe](e, t), t += 512;
                break;
              case "ignore":
              case "body":
                t += this[foe](e, t);
                break;
              case "meta":
                t += this[goe](e, t);
                break;
              default:
                throw new Error("invalid state: " + this[Xne]);
            }
            t < r && (this[aoe] = this[aoe] ? Buffer.concat([e.subarray(t), this[aoe]]) : e.subarray(t));
          }
          end(e, t, r) {
            return "function" == typeof e && (r = e, t = void 0, e = void 0), "function" == typeof t && (r = t, t = void 0), "string" == typeof e && (e = Buffer.from(e, t)), r && this.once("finish", r), this[Soe] || (this[poe] ? (e && (this[Ioe] += e.length, this[poe].write(e)), this[poe].end()) : (this[coe] = !0, (void 0 === this.brotli || void 0 === this.zstd) && (e = e || Buffer.alloc(0)), e && this.write(e), this[boe]())), this;
          }
        },
        Ooe = e => {
          let t = e.length - 1,
            r = -1;
          for (; t > -1 && "/" === e.charAt(t);) r = t, t--;
          return -1 === r ? e : e.slice(0, r);
        },
        Doe = (e, t) => {
          let r = new Map(t.map(e => [Ooe(e), !0])),
            n = e.filter,
            o = (e, t = "", n = 0) => {
              if (n >= 100) return r.set(e, !1), !1;
              let s,
                i = t || (0, _te.parse)(e).root || ".";
              if (e === i) s = !1;else {
                let t = r.get(e);
                s = void 0 !== t ? t : o((0, _te.dirname)(e), i, n + 1);
              }
              return r.set(e, s), s;
            };
          e.filter = n ? (e, t) => n(e, t) && o(Ooe(e)) : e => o(Ooe(e));
        },
        Noe = Kre(e => {
          let t,
            r = new Roe(e),
            n = e.file;
          try {
            t = _n.openSync(n, "r");
            let o = _n.fstatSync(t),
              s = e.maxReadSize || 16777216;
            if (o.size < s) {
              let e = Buffer.allocUnsafe(o.size),
                n = _n.readSync(t, e, 0, o.size, 0);
              r.end(n === e.byteLength ? e : e.subarray(0, n));
            } else {
              let e = 0,
                n = Buffer.allocUnsafe(s);
              for (; e < o.size;) {
                let o = _n.readSync(t, n, 0, s, e);
                if (0 === o) break;
                e += o, r.write(n.subarray(0, o));
              }
              r.end();
            }
          } finally {
            if ("number" == typeof t) try {
              _n.closeSync(t);
            } catch {}
          }
        }, (e, t) => {
          let r = new Roe(e),
            n = e.maxReadSize || 16777216,
            o = e.file;
          return new Promise((e, t) => {
            r.on("error", t), r.on("end", e), _n.stat(o, (e, s) => {
              if (e) t(e);else {
                let e = new Jre(o, {
                  readSize: n,
                  size: s.size
                });
                e.on("error", t), e.pipe(r);
              }
            });
          });
        }, e => new Roe(e), e => new Roe(e), (e, t) => {
          t?.length && Doe(e, t), e.noResume || (e => {
            let t = e.onReadEntry;
            e.onReadEntry = t ? e => {
              t(e), e.resume();
            } : e => e.resume();
          })(e);
        }),
        Foe = (e, t, r) => (e &= 4095, r && (e = -19 & e | 384), t && (256 & e && (e |= 64), 32 & e && (e |= 8), 4 & e && (e |= 1)), e),
        {
          isAbsolute: Loe,
          parse: Uoe
        } = xn.win32,
        Boe = e => {
          let t = "",
            r = Uoe(e);
          for (; Loe(e) || r.root;) {
            let n = "/" === e.charAt(0) && "//?/" !== e.slice(0, 4) ? "/" : r.root;
            e = e.slice(n.length), t += n, r = Uoe(e);
          }
          return [t, e];
        },
        $oe = ["|", "<", ">", "?", ":"],
        qoe = $oe.map(e => String.fromCodePoint(61440 + Number(e.codePointAt(0)))),
        joe = new Map($oe.map((e, t) => [e, qoe[t]])),
        Joe = new Map(qoe.map((e, t) => [e, $oe[t]])),
        zoe = e => $oe.reduce((e, t) => e.split(t).join(joe.get(t)), e),
        Hoe = (e, t) => t ? (e = Wne(e).replace(/^\.(\/|$)/, ""), Ooe(t) + "/" + e) : Wne(e),
        Woe = Symbol("process"),
        Goe = Symbol("file"),
        Yoe = Symbol("directory"),
        Voe = Symbol("symlink"),
        Koe = Symbol("hardlink"),
        Zoe = Symbol("header"),
        Xoe = Symbol("read"),
        Qoe = Symbol("lstat"),
        ese = Symbol("onlstat"),
        tse = Symbol("onread"),
        rse = Symbol("onreadlink"),
        nse = Symbol("openfile"),
        ose = Symbol("onopenfile"),
        sse = Symbol("close"),
        ise = Symbol("mode"),
        ase = Symbol("awaitDrain"),
        lse = Symbol("ondrain"),
        cse = Symbol("prefix")