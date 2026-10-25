var OXt,
  Bng,
  Ebs,
  Ung,
  Ibs,
  vct = L({
    "amdX.js"() {
      "use strict";

      E(), Yi(), Ri(), Sn(), ta(), OXt = !1, Bng = class {
        constructor(t, e, n) {
          this.id = t, this.dependencies = e, this.callback = n;
        }
      }, Ebs = class {
        constructor() {
          this._isWebWorker = typeof self == "object" && self.constructor && self.constructor.name === "DedicatedWorkerGlobalScope", this._isRenderer = typeof document == "object", this._defineCalls = [], this._state = 1;
        }
        _initialize() {
          if (this._state === 1) {
            if (globalThis.define) {
              this._state = 3;
              return;
            }
          } else return;
          this._state = 2, globalThis.define = (e, n, i) => {
            typeof e != "string" && (i = n, n = e, e = null), (typeof n != "object" || !Array.isArray(n)) && (i = n, n = null), this._defineCalls.push(new Bng(e, n, i));
          }, globalThis.define.amd = !0, this._isRenderer ? this._amdPolicy = globalThis._VSCODE_WEB_PACKAGE_TTP ?? window.trustedTypes?.createPolicy("amdLoader", {
            createScriptURL(e) {
              if (e.startsWith(window.location.origin) || e.startsWith(`${Mt.vscodeFileResource}://${vyr}`)) return e;
              throw new Error(`[trusted_script_src] Invalid script url: ${e}`);
            }
          }) : this._isWebWorker && (this._amdPolicy = globalThis._VSCODE_WEB_PACKAGE_TTP ?? globalThis.trustedTypes?.createPolicy("amdLoader", {
            createScriptURL(e) {
              return e;
            }
          }));
        }
        async load(e) {
          if (this._initialize(), this._state === 3) return new Promise(o => {
            const a = xi();
            globalThis.define(a, [e], function (l) {
              o(l);
            });
          });
          const n = await (this._isWebWorker ? this._workerLoadScript(e) : this._isRenderer ? this._rendererLoadScript(e) : this._nodeJSLoadScript(e));
          if (!n) {
            console.warn(`Did not receive a define call from script ${e}`);
            return;
          }
          const i = {},
            r = [],
            s = [];
          if (Array.isArray(n.dependencies)) for (const o of n.dependencies) o === "exports" ? r.push(i) : s.push(o);
          if (s.length > 0) throw new Error(`Cannot resolve dependencies for script ${e}. The dependencies are: ${s.join(", ")}`);
          return typeof n.callback == "function" ? n.callback(...r) ?? i : n.callback;
        }
        _rendererLoadScript(e) {
          return new Promise((n, i) => {
            const r = document.createElement("script");
            r.setAttribute("async", "async"), r.setAttribute("type", "text/javascript");
            const s = () => {
                r.removeEventListener("load", o), r.removeEventListener("error", a);
              },
              o = l => {
                s(), n(this._defineCalls.pop());
              },
              a = l => {
                s(), i(l);
              };
            r.addEventListener("load", o), r.addEventListener("error", a), this._amdPolicy && (e = this._amdPolicy.createScriptURL(e)), r.setAttribute("src", e), window.document.getElementsByTagName("head")[0].appendChild(r);
          });
        }
        async _workerLoadScript(e) {
          return this._amdPolicy && (e = this._amdPolicy.createScriptURL(e)), await import(e), this._defineCalls.pop();
        }
        async _nodeJSLoadScript(e) {
          try {
            const n = (await import("fs")).default,
              i = (await import("vm")).default,
              r = (await import("module")).default,
              s = st.parse(e).fsPath,
              o = n.readFileSync(s).toString(),
              a = r.wrap(o.replace(/^#!.*/, ""));
            return new i.Script(a).runInThisContext().apply(), this._defineCalls.pop();
          } catch (n) {
            throw n;
          }
        }
      }, Ebs.INSTANCE = new Ebs(), Ung = Ebs, Ibs = new Map();
    }
  });
function NT0(t, e) {
  const n = e.minBytesRequiredForDetection ?? e.guessEncoding ? Wng : Hng;
  return new Promise((i, r) => {
    const s = Qet(h => h.join("")),
      o = [];
    let a = 0,
      l,
      c;
    const u = new Al(),
      d = async () => {
        try {
          const h = o.length,
            p = Ar.concat(o),
            f = await HT0({
              buffer: p,
              bytesRead: a
            }, e.guessEncoding, e.candidateGuessEncodings);
          if (f.seemsBinary && e.acceptTextOnly) throw new qng("Stream is binary but only text is accepted for decoding", 1);
          f.encoding = await e.overwriteEncoding(f.encoding), l = await zng.create(f.encoding);
          const g = l.write(p.buffer);
          s.write(g);
          for (let _ = h; _ < o.length; _++) s.write(l.write(o[_].buffer));
          o.length = 0, a = 0, i({
            stream: s,
            detected: f
          });
        } catch (h) {
          u.cancel(), s.destroy(), r(h);
        }
      };
    Zet(t, {
      onData: async h => {
        l ? s.write(l.write(h.buffer)) : (o.push(h), a += h.byteLength, a >= n && (t.pause(), await (c ??= d()), setTimeout(() => t.resume())));
      },
      onError: h => s.error(h),
      onEnd: async () => {
        l || (await (c ??= d())), s.end(l?.end());
      }
    }, u.token);
  });
}
async function LT0(t, e, n) {
  const r = (await Lie("@vscode/iconv-lite-umd", "lib/iconv-lite-umd.js")).getEncoder(oAl(e), n);
  let s = !1,
    o = !1;
  return {
    read() {
      if (o) return null;
      const a = t.read();
      if (typeof a != "string") {
        if (o = !0, !s && n?.addBOM) switch (e) {
          case UG:
          case NVe:
            return Ar.wrap(Uint8Array.from(iDn));
          case bxt:
            return Ar.wrap(Uint8Array.from(hDi));
          case yxt:
            return Ar.wrap(Uint8Array.from(xbs));
        }
        const l = r.end();
        return l && l.length > 0 ? (s = !0, Ar.wrap(l)) : null;
      }
      return s = !0, Ar.wrap(r.write(a));
    }
  };
}
async function OT0(t) {
  return (await Lie("@vscode/iconv-lite-umd", "lib/iconv-lite-umd.js")).encodingExists(oAl(t));
}
function oAl(t) {
  return t === NVe || t === null ? UG : t;
}
function FT0(t, e) {
  if (!t || e < hDi.length) return null;
  const n = t.readUInt8(0),
    i = t.readUInt8(1);
  if (n === hDi[0] && i === hDi[1]) return bxt;
  if (n === xbs[0] && i === xbs[1]) return yxt;
  if (e < iDn.length) return null;
  const r = t.readUInt8(2);
  return n === iDn[0] && i === iDn[1] && r === iDn[2] ? NVe : null;
}
async function BT0(t, e) {
  const n = await Lie("jschardet", "dist/jschardet.min.js"),
    i = t.slice(0, Gng),
    r = $T0(i.buffer);
  e && (e = xm(e.map(a => jT0(a))), e.length === 0 && (e = void 0));
  let s;
  try {
    s = n.detect(r, e ? {
      detectEncodings: e
    } : void 0);
  } catch {
    return null;
  }
  if (!s || !s.encoding) return null;
  const o = s.encoding.toLowerCase();
  return 0 <= Vng.indexOf(o) ? null : UT0(s.encoding);
}
function jng(t) {
  return t.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
}
function UT0(t) {
  const e = jng(t);
  return Kng[e] || e;
}
function jT0(t) {
  const e = jng(t),
    n = pDi[e];
  return n ? n.guessableName : void 0;
}
function $T0(t) {
  let e = "";
  for (let n = 0; n < t.length; n++) e += String.fromCharCode(t[n]);
  return e;
}
function HT0({
  buffer: t,
  bytesRead: e
}, n, i) {
  let r = FT0(t, e),
    s = !1;
  if (r !== bxt && r !== yxt && t) {
    let o = !0,
      a = !0,
      l = !1;
    for (let c = 0; c < e && c < $ng; c++) {
      const u = c % 2 === 1,
        d = t.readUInt8(c) === 0;
      if (d && (l = !0), o && (u && !d || !u && d) && (o = !1), a && (u && d || !u && !d) && (a = !1), d && !o && !a) break;
    }
    l && (o ? r = yxt : a ? r = bxt : s = !0);
  }
  return n && !s && !r && t ? BT0(t.slice(0, e), i).then(o => ({
    seemsBinary: !1,
    encoding: o
  })) : {
    seemsBinary: s,
    encoding: r
  };
}
var UG,
  NVe,
  bxt,
  yxt,
  hDi,
  xbs,
  iDn,
  $ng,
  Hng,
  Wng,
  Gng,
  qng,
  zng,
  Vng,
  Kng,
  jJ,
  pDi,
  mDi = L({
    "encoding.js"() {
      "use strict";

      E(), FOe(), za(), vct(), fo(), ho(), UG = "utf8", NVe = "utf8bom", bxt = "utf16be", yxt = "utf16le", hDi = [254, 255], xbs = [255, 254], iDn = [239, 187, 191], $ng = 512, Hng = 512, Wng = 512 * 8, Gng = 512 * 128, qng = class extends Error {
        constructor(t, e) {
          super(t), this.decodeStreamErrorKind = e;
        }
      }, zng = class Ydy {
        constructor(e) {
          this.iconvLiteDecoder = e;
        }
        static async create(e) {
          let n;
          if (e !== UG) n = (await Lie("@vscode/iconv-lite-umd", "lib/iconv-lite-umd.js")).getDecoder(oAl(e));else {
            const i = new TextDecoder();
            n = {
              write(r) {
                return i.decode(r, {
                  stream: !0
                });
              },
              end() {
                return i.decode();
              }
            };
          }
          return new Ydy(n);
        }
        write(e) {
          return this.iconvLiteDecoder.write(e);
        }
        end() {
          return this.iconvLiteDecoder.end();
        }
      }, Vng = ["ascii", "utf-16", "utf-32"], Kng = {
        ibm866: "cp866",
        big5: "cp950"
      }, jJ = {
        utf8: {
          labelLong: "UTF-8",
          labelShort: "UTF-8",
          order: 1,
          alias: "utf8bom",
          guessableName: "UTF-8"
        },
        utf8bom: {
          labelLong: "UTF-8 with BOM",
          labelShort: "UTF-8 with BOM",
          encodeOnly: !0,
          order: 2,
          alias: "utf8"
        },
        utf16le: {
          labelLong: "UTF-16 LE",
          labelShort: "UTF-16 LE",
          order: 3,
          guessableName: "UTF-16LE"
        },
        utf16be: {
          labelLong: "UTF-16 BE",
          labelShort: "UTF-16 BE",
          order: 4,
          guessableName: "UTF-16BE"
        },
        windows1252: {
          labelLong: "Western (Windows 1252)",
          labelShort: "Windows 1252",
          order: 5,
          guessableName: "windows-1252"
        },
        iso88591: {
          labelLong: "Western (ISO 8859-1)",
          labelShort: "ISO 8859-1",
          order: 6
        },
        iso88593: {
          labelLong: "Western (ISO 8859-3)",
          labelShort: "ISO 8859-3",
          order: 7
        },
        iso885915: {
          labelLong: "Western (ISO 8859-15)",
          labelShort: "ISO 8859-15",
          order: 8
        },
        macroman: {
          labelLong: "Western (Mac Roman)",
          labelShort: "Mac Roman",
          order: 9
        },
        cp437: {
          labelLong: "DOS (CP 437)",
          labelShort: "CP437",
          order: 10
        },
        windows1256: {
          labelLong: "Arabic (Windows 1256)",
          labelShort: "Windows 1256",
          order: 11
        },
        iso88596: {
          labelLong: "Arabic (ISO 8859-6)",
          labelShort: "ISO 8859-6",
          order: 12
        },
        windows1257: {
          labelLong: "Baltic (Windows 1257)",
          labelShort: "Windows 1257",
          order: 13
        },
        iso88594: {
          labelLong: "Baltic (ISO 8859-4)",
          labelShort: "ISO 8859-4",
          order: 14
        },
        iso885914: {
          labelLong: "Celtic (ISO 8859-14)",
          labelShort: "ISO 8859-14",
          order: 15
        },
        windows1250: {
          labelLong: "Central European (Windows 1250)",
          labelShort: "Windows 1250",
          order: 16,
          guessableName: "windows-1250"
        },
        iso88592: {
          labelLong: "Central European (ISO 8859-2)",
          labelShort: "ISO 8859-2",
          order: 17,
          guessableName: "ISO-8859-2"
        },
        cp852: {
          labelLong: "Central European (CP 852)",
          labelShort: "CP 852",
          order: 18
        },
        windows1251: {
          labelLong: "Cyrillic (Windows 1251)",
          labelShort: "Windows 1251",
          order: 19,
          guessableName: "windows-1251"
        },
        cp866: {
          labelLong: "Cyrillic (CP 866)",
          labelShort: "CP 866",
          order: 20,
          guessableName: "IBM866"
        },
        cp1125: {
          labelLong: "Cyrillic (CP 1125)",
          labelShort: "CP 1125",
          order: 21,
          guessableName: "IBM1125"
        },
        iso88595: {
          labelLong: "Cyrillic (ISO 8859-5)",
          labelShort: "ISO 8859-5",
          order: 22,
          guessableName: "ISO-8859-5"
        },
        koi8r: {
          labelLong: "Cyrillic (KOI8-R)",
          labelShort: "KOI8-R",
          order: 23,
          guessableName: "KOI8-R"
        },
        koi8u: {
          labelLong: "Cyrillic (KOI8-U)",
          labelShort: "KOI8-U",
          order: 24
        },
        iso885913: {
          labelLong: "Estonian (ISO 8859-13)",
          labelShort: "ISO 8859-13",
          order: 25
        },
        windows1253: {
          labelLong: "Greek (Windows 1253)",
          labelShort: "Windows 1253",
          order: 26,
          guessableName: "windows-1253"
        },
        iso88597: {
          labelLong: "Greek (ISO 8859-7)",
          labelShort: "ISO 8859-7",
          order: 27,
          guessableName: "ISO-8859-7"
        },
        windows1255: {
          labelLong: "Hebrew (Windows 1255)",
          labelShort: "Windows 1255",
          order: 28,
          guessableName: "windows-1255"
        },
        iso88598: {
          labelLong: "Hebrew (ISO 8859-8)",
          labelShort: "ISO 8859-8",
          order: 29,
          guessableName: "ISO-8859-8"
        },
        iso885910: {
          labelLong: "Nordic (ISO 8859-10)",
          labelShort: "ISO 8859-10",
          order: 30
        },
        iso885916: {
          labelLong: "Romanian (ISO 8859-16)",
          labelShort: "ISO 8859-16",
          order: 31
        },
        windows1254: {
          labelLong: "Turkish (Windows 1254)",
          labelShort: "Windows 1254",
          order: 32
        },
        iso88599: {
          labelLong: "Turkish (ISO 8859-9)",
          labelShort: "ISO 8859-9",
          order: 33
        },
        windows1258: {
          labelLong: "Vietnamese (Windows 1258)",
          labelShort: "Windows 1258",
          order: 34
        },
        gbk: {
          labelLong: "Simplified Chinese (GBK)",
          labelShort: "GBK",
          order: 35
        },
        gb18030: {
          labelLong: "Simplified Chinese (GB18030)",
          labelShort: "GB18030",
          order: 36
        },
        cp950: {
          labelLong: "Traditional Chinese (Big5)",
          labelShort: "Big5",
          order: 37,
          guessableName: "Big5"
        },
        big5hkscs: {
          labelLong: "Traditional Chinese (Big5-HKSCS)",
          labelShort: "Big5-HKSCS",
          order: 38
        },
        shiftjis: {
          labelLong: "Japanese (Shift JIS)",
          labelShort: "Shift JIS",
          order: 39,
          guessableName: "SHIFT_JIS"
        },
        eucjp: {
          labelLong: "Japanese (EUC-JP)",
          labelShort: "EUC-JP",
          order: 40,
          guessableName: "EUC-JP"
        },
        euckr: {
          labelLong: "Korean (EUC-KR)",
          labelShort: "EUC-KR",
          order: 41,
          guessableName: "EUC-KR"
        },
        windows874: {
          labelLong: "Thai (Windows 874)",
          labelShort: "Windows 874",
          order: 42
        },
        iso885911: {
          labelLong: "Latin/Thai (ISO 8859-11)",
          labelShort: "ISO 8859-11",
          order: 43
        },
        koi8ru: {
          labelLong: "Cyrillic (KOI8-RU)",
          labelShort: "KOI8-RU",
          order: 44
        },
        koi8t: {
          labelLong: "Tajik (KOI8-T)",
          labelShort: "KOI8-T",
          order: 45
        },
        gb2312: {
          labelLong: "Simplified Chinese (GB 2312)",
          labelShort: "GB 2312",
          order: 46,
          guessableName: "GB2312"
        },
        cp865: {
          labelLong: "Nordic DOS (CP 865)",
          labelShort: "CP 865",
          order: 47
        },
        cp850: {
          labelLong: "Western European DOS (CP 850)",
          labelShort: "CP 850",
          order: 48
        }
      }, pDi = (() => {
        const t = {};
        for (const e in jJ) jJ[e].guessableName && (t[e] = jJ[e]);
        return t;
      })();
    }
  }),
  aye,
  aAl = L({
    "untitledTextEditorModel.js"() {
      "use strict";

      E(), QMn(), Vp(), Ep(), qt(), oye(), mT(), AC(), G4(), nDn(), y_(), Eo(), Xf(), T7t(), $o(), Da(), mDi(), za(), hxt(), Cy(), aye = class extends OMe {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f) {
          super(o, s, p, f), this.resource = t, this.hasAssociatedFilePath = e, this.initialValue = n, this.preferredLanguageId = i, this.preferredEncoding = r, this.workingCopyBackupService = a, this.textResourceConfigurationService = l, this.workingCopyService = c, this.textFileService = u, this.labelService = d, this.editorService = h, this._onDidChangeContent = this._register(new Ze()), this.onDidChangeContent = this._onDidChangeContent.event, this._onDidChangeName = this._register(new Ze()), this.onDidChangeName = this._onDidChangeName.event, this._onDidChangeDirty = this._register(new Ze()), this.onDidChangeDirty = this._onDidChangeDirty.event, this._onDidChangeEncoding = this._register(new Ze()), this.onDidChangeEncoding = this._onDidChangeEncoding.event, this._onDidSave = this._register(new Ze()), this.onDidSave = this._onDidSave.event, this._onDidRevert = this._register(new Ze()), this.onDidRevert = this._onDidRevert.event, this.typeId = _xt, this.capabilities = 2, this.configuredLabelFormat = "content", this.cachedModelFirstLineWords = void 0, this.ignoreDirtyOnModelContentChange = !1, this.dirty = this.hasAssociatedFilePath || !!this.initialValue, this._register(this.workingCopyService.registerWorkingCopy(this)), i && this.setLanguageId(i), this.onConfigurationChange(void 0, !1), this.registerListeners();
        }
        get name() {
          return this.configuredLabelFormat === "content" && !this.hasAssociatedFilePath && this.cachedModelFirstLineWords ? this.cachedModelFirstLineWords : this.labelService.getUriBasenameLabel(this.resource);
        }
        registerListeners() {
          this._register(this.textResourceConfigurationService.onDidChangeConfiguration(t => this.onConfigurationChange(t, !0)));
        }
        onConfigurationChange(t, e) {
          if (!t || t.affectsConfiguration(this.resource, "files.encoding")) {
            const n = this.textResourceConfigurationService.getValue(this.resource, "files.encoding");
            this.configuredEncoding !== n && typeof n == "string" && (this.configuredEncoding = n, e && !this.preferredEncoding && this._onDidChangeEncoding.fire());
          }
          if (!t || t.affectsConfiguration(this.resource, "workbench.editor.untitled.labelFormat")) {
            const n = this.textResourceConfigurationService.getValue(this.resource, "workbench.editor.untitled.labelFormat");
            this.configuredLabelFormat !== n && (n === "content" || n === "name") && (this.configuredLabelFormat = n, e && this._onDidChangeName.fire());
          }
        }
        setLanguageId(t, e) {
          const n = t === aye.ACTIVE_EDITOR_LANGUAGE_ID ? this.editorService.activeTextEditorLanguageId : t;
          this.preferredLanguageId = n, n && super.setLanguageId(n, e);
        }
        getLanguageId() {
          return this.textEditorModel ? this.textEditorModel.getLanguageId() : this.preferredLanguageId;
        }
        getEncoding() {
          return this.preferredEncoding || this.configuredEncoding;
        }
        async setEncoding(t) {
          const e = this.getEncoding();
          this.preferredEncoding = t, e !== this.preferredEncoding && this._onDidChangeEncoding.fire();
        }
        isDirty() {
          return this.dirty;
        }
        isModified() {
          return this.isDirty();
        }
        setDirty(t) {
          this.dirty !== t && (this.dirty = t, this._onDidChangeDirty.fire());
        }
        async save(t) {
          const e = await this.textFileService.save(this.resource, t);
          return e && this._onDidSave.fire({
            reason: t?.reason,
            source: t?.source
          }), !!e;
        }
        async revert() {
          this.ignoreDirtyOnModelContentChange = !0;
          try {
            this.updateTextEditorModel(Rli(""));
          } finally {
            this.ignoreDirtyOnModelContentChange = !1;
          }
          this.setDirty(!1), this._onDidRevert.fire();
        }
        async backup(t) {
          let e;
          return this.isResolved() ? e = await this.textFileService.getEncodedReadable(this.resource, this.createSnapshot() ?? void 0, {
            encoding: UG
          }) : typeof this.initialValue == "string" && (e = $md(Ar.fromString(this.initialValue))), {
            content: e
          };
        }
        async resolve() {
          let t = !1,
            e = !1;
          if (this.textEditorModel) this.updateTextEditorModel(void 0, this.preferredLanguageId);else {
            let i;
            const r = await this.workingCopyBackupService.resolve(this);
            r ? (i = r.value, e = !0) : i = nbt(Ar.fromString(this.initialValue || ""));
            const s = await FXo(await this.textFileService.getDecodedStream(this.resource, i, {
              encoding: UG
            }));
            this.createTextEditorModel(s, this.resource, this.preferredLanguageId), t = !0;
          }
          const n = Pd(this.textEditorModel);
          return this.installModelListeners(n), t && ((e || this.initialValue) && this.updateNameFromFirstLine(n), this.setDirty(this.hasAssociatedFilePath || !!e || !!this.initialValue), (e || this.initialValue) && this._onDidChangeContent.fire()), super.resolve();
        }
        installModelListeners(t) {
          this._register(t.onDidChangeContent(e => this.onModelContentChanged(t, e))), this._register(t.onDidChangeLanguage(() => this.onConfigurationChange(void 0, !0))), super.installModelListeners(t);
        }
        onModelContentChanged(t, e) {
          this.ignoreDirtyOnModelContentChange || (!this.hasAssociatedFilePath && t.getLineCount() === 1 && t.getLineLength(1) === 0 ? this.setDirty(!1) : this.setDirty(!0)), e.changes.some(n => (n.range.startLineNumber === 1 || n.range.endLineNumber === 1) && n.range.startColumn <= aye.FIRST_LINE_NAME_CANDIDATE_MAX_LENGTH) && this.updateNameFromFirstLine(t), this._onDidChangeContent.fire(), this.autoDetectLanguage();
        }
        updateNameFromFirstLine(t) {
          if (this.hasAssociatedFilePath) return;
          let e,
            n = t.getValueInRange({
              startLineNumber: 1,
              endLineNumber: 1,
              startColumn: 1,
              endColumn: aye.FIRST_LINE_NAME_CANDIDATE_MAX_LENGTH + 1
            }).trim().replace(/\s+/g, " ").replace(/\u202E/g, "");
          n = n.substr(0, hmd(n, aye.FIRST_LINE_NAME_MAX_LENGTH)[0]), n && JIr().exec(n) && (e = n), e !== this.cachedModelFirstLineWords && (this.cachedModelFirstLineWords = e, this._onDidChangeName.fire());
        }
        isReadonly() {
          return !1;
        }
      }, aye.FIRST_LINE_NAME_MAX_LENGTH = 40, aye.FIRST_LINE_NAME_CANDIDATE_MAX_LENGTH = aye.FIRST_LINE_NAME_MAX_LENGTH * 10, aye.ACTIVE_EDITOR_LANGUAGE_ID = "${activeEditorLanguage}", aye = Ae([F(5, Dh), F(6, ld), F(7, mme), F(8, ew), F(9, i5), F(10, lv), F(11, Kp), F(12, mr), F(13, RVe), F(14, Q1)], aye);
    }
  }),
  E9e,
  rDn,
  I9e = L({
    "untitledTextEditorService.js"() {
      "use strict";

      E(), Sn(), kt(), aAl(), ur(), qt(), hu(), Yi(), Ve(), Un(), E9e = Qn("untitledTextEditorService"), rDn = class extends at {
        constructor(t, e) {
          super(), this.instantiationService = t, this.configurationService = e, this._onDidSave = this._register(new Ze()), this.onDidSave = this._onDidSave.event, this._onDidChangeDirty = this._register(new Ze()), this.onDidChangeDirty = this._onDidChangeDirty.event, this._onDidChangeEncoding = this._register(new Ze()), this.onDidChangeEncoding = this._onDidChangeEncoding.event, this._onDidCreate = this._register(new Ze()), this.onDidCreate = this._onDidCreate.event, this._onWillDispose = this._register(new Ze()), this.onWillDispose = this._onWillDispose.event, this._onDidChangeLabel = this._register(new Ze()), this.onDidChangeLabel = this._onDidChangeLabel.event, this.mapResourceToModel = new od();
        }
        get(t) {
          return this.mapResourceToModel.get(t);
        }
        getValue(t) {
          return this.get(t)?.textEditorModel?.getValue();
        }
        async resolve(t) {
          const e = this.doCreateOrGet(t);
          return await e.resolve(), e;
        }
        create(t) {
          return this.doCreateOrGet(t);
        }
        doCreateOrGet(t = Object.create(null)) {
          const e = this.massageOptions(t);
          return e.untitledResource && this.mapResourceToModel.has(e.untitledResource) ? this.mapResourceToModel.get(e.untitledResource) : this.doCreate(e);
        }
        massageOptions(t) {
          const e = Object.create(null);
          if (t.associatedResource ? (e.untitledResource = st.from({
            scheme: Mt.untitled,
            authority: t.associatedResource.authority,
            fragment: t.associatedResource.fragment,
            path: t.associatedResource.path,
            query: t.associatedResource.query
          }), e.associatedResource = t.associatedResource) : t.untitledResource?.scheme === Mt.untitled && (e.untitledResource = t.untitledResource), t.languageId) e.languageId = t.languageId;else if (!e.associatedResource) {
            const n = this.configurationService.getValue();
            n.files?.defaultLanguage && (e.languageId = n.files.defaultLanguage);
          }
          return e.encoding = t.encoding, e.initialValue = t.initialValue, e;
        }
        doCreate(t) {
          let e = t.untitledResource;
          if (!e) {
            let i = 1;
            do e = st.from({
              scheme: Mt.untitled,
              path: `Untitled-${i}`
            }), i++; while (this.mapResourceToModel.has(e));
          }
          const n = this._register(this.instantiationService.createInstance(aye, e, !!t.associatedResource, t.initialValue, t.languageId, t.encoding));
          return this.registerModel(n), n;
        }
        registerModel(t) {
          const e = new Pt();
          e.add(t.onDidChangeDirty(() => this._onDidChangeDirty.fire(t))), e.add(t.onDidChangeName(() => this._onDidChangeLabel.fire(t))), e.add(t.onDidChangeEncoding(() => this._onDidChangeEncoding.fire(t))), e.add(t.onWillDispose(() => this._onWillDispose.fire(t))), sn.once(t.onWillDispose)(() => {
            this.mapResourceToModel.delete(t.resource), e.dispose();
          }), this.mapResourceToModel.set(t.resource, t), this._onDidCreate.fire(t), t.isDirty() && this._onDidChangeDirty.fire(t);
        }
        isUntitledWithAssociatedResource(t) {
          return t.scheme === Mt.untitled && t.path.length > 1 && !rDn.UNTITLED_WITHOUT_ASSOCIATED_RESOURCE_REGEX.test(t.path);
        }
        canDispose(t) {
          return t.isDisposed() ? !0 : this.doCanDispose(t);
        }
        async doCanDispose(t) {
          return t.isDirty() ? (await sn.toPromise(t.onDidChangeDirty), this.canDispose(t)) : !0;
        }
        notifyDidSave(t, e) {
          this._onDidSave.fire({
            source: t,
            target: e
          });
        }
      }, rDn.UNTITLED_WITHOUT_ASSOCIATED_RESOURCE_REGEX = /Untitled-\d+/, rDn = Ae([F(0, _n), F(1, fi)], rDn), Cn(E9e, rDn, 1);
    }
  });
function WT0() {
  Ga.registerCommandAndKeybindingRule({
    id: Rbs,
    weight: 200,
    when: Pgs,
    primary: dt.Alt | Xe.F5,
    handler: (a, ...l) => e(a, l, !0)
  }), Gi.appendMenuItem(Nt.CommandPalette, {
    command: {
      id: Rbs,
      title: xt(3354, "Go to Next Change")
    }
  }), Ga.registerCommandAndKeybindingRule({
    id: Pbs,
    weight: 200,
    when: Pgs,
    primary: dt.Alt | dt.Shift | Xe.F5,
    handler: (a, ...l) => e(a, l, !1)
  }), Gi.appendMenuItem(Nt.CommandPalette, {
    command: {
      id: Pbs,
      title: xt(3355, "Go to Previous Change")
    }
  });
  function t(a, l) {
    const c = a.get(mr),
      u = l.length > 0 && l[0] instanceof st ? l[0] : void 0;
    for (const d of [c.activeEditorPane, ...c.visibleEditorPanes]) if (d instanceof C9e && (!u || d.input instanceof DP && Xc(d.input.primary.resource, u))) return d;
  }
  function e(a, l, c) {
    const u = t(a, l);
    u && u.getControl()?.goToDiff(c ? "next" : "previous");
  }
  let n;
  (a => {
    a[a.Original = 0] = "Original", a[a.Modified = 1] = "Modified", a[a.Toggle = 2] = "Toggle";
  })(n || (n = {}));
  function i(a, l, c) {
    const u = t(a, l);
    if (u) switch (c) {
      case 0:
        u.getControl()?.getOriginalEditor().focus();
        break;
      case 1:
        u.getControl()?.getModifiedEditor().focus();
        break;
      case 2:
        return u.getControl()?.getModifiedEditor().hasWidgetFocus() ? i(a, l, 0) : i(a, l, 1);
    }
  }
  function r(a, l) {
    const c = a.get(ew),
      d = t(a, l)?.getControl()?.getModifiedEditor()?.getModel();
    if (!d) return;
    const h = "diffEditor.renderSideBySide",
      p = c.getValue(d.uri, h);
    c.updateValue(d.uri, h, !p);
  }
  function s(a, l) {
    const c = a.get(ew),
      d = t(a, l)?.getControl()?.getModifiedEditor()?.getModel();
    if (!d) return;
    const h = "diffEditor.ignoreTrimWhitespace",
      p = c.getValue(d.uri, h);
    c.updateValue(d.uri, h, !p);
  }
  async function o(a, l) {
    const c = a.get(mr),
      u = t(a, l),
      d = u?.group,
      h = u?.input;
    if (!u || typeof d > "u" || !(h instanceof DP) || !h.modified.resource) return;
    const p = h.toUntyped({
      preserveViewState: d.id,
      preserveResource: !0
    });
    p && (h.modified.isModified() && c.findEditors({
      resource: h.modified.resource,
      typeId: h.modified.typeId,
      editorId: h.modified.editorId
    }).length === 0 && (await c.openEditor({
      ...p.modified,
      options: {
        ...p.modified.options,
        pinned: !0,
        inactive: !0
      }
    }, d)), await c.replaceEditors([{
      editor: h,
      replacement: {
        ...p,
        original: p.modified,
        modified: p.original,
        options: {
          ...p.options,
          pinned: !0
        }
      }
    }], d));
  }
  Ga.registerCommandAndKeybindingRule({
    id: Abs,
    weight: 200,
    when: void 0,
    primary: void 0,
    handler: (a, ...l) => r(a, l)
  }), Ga.registerCommandAndKeybindingRule({
    id: lAl,
    weight: 200,
    when: void 0,
    primary: void 0,
    handler: (a, ...l) => i(a, l, 1)
  }), Ga.registerCommandAndKeybindingRule({
    id: cAl,
    weight: 200,
    when: void 0,
    primary: void 0,
    handler: (a, ...l) => i(a, l, 0)
  }), Ga.registerCommandAndKeybindingRule({
    id: uAl,
    weight: 200,
    when: void 0,
    primary: void 0,
    handler: (a, ...l) => i(a, l, 2)
  }), Ga.registerCommandAndKeybindingRule({
    id: dAl,
    weight: 200,
    when: void 0,
    primary: void 0,
    handler: (a, ...l) => s(a, l)
  }), Ga.registerCommandAndKeybindingRule({
    id: Mbs,
    weight: 200,
    when: void 0,
    primary: void 0,
    handler: (a, ...l) => o(a, l)
  }), Gi.appendMenuItem(Nt.CommandPalette, {
    command: {
      id: Abs,
      title: xt(3356, "Toggle Inline View"),
      category: D(3352, null)
    },
    when: FJ
  }), Gi.appendMenuItem(Nt.CommandPalette, {
    command: {
      id: Mbs,
      title: xt(3357, "Swap Left and Right Editor Side"),
      category: D(3353, null)
    },
    when: ft.and(FJ, Ags)
  });
}
var Abs,
  Rbs,
  Pbs,
  lAl,
  cAl,
  uAl,
  Yng,
  dAl,
  Mbs,
  Xng = L({
    "diffEditorCommands.js"() {
      "use strict";

      E(), Oa(), Rr(), Sn(), mT(), Lt(), ss(), Vi(), NT(), eAl(), ug(), Fle(), $o(), Abs = "toggle.diff.renderSideBySide", Rbs = "workbench.action.compareEditor.nextChange", Pbs = "workbench.action.compareEditor.previousChange", lAl = "workbench.action.compareEditor.focusPrimarySide", cAl = "workbench.action.compareEditor.focusSecondarySide", uAl = "workbench.action.compareEditor.focusOtherSide", Yng = "workbench.action.compareEditor.openSide", dAl = "toggle.diff.ignoreTrimWhitespace", Mbs = "workbench.action.compareEditor.swapSides";
    }
  });
function l7(t, e, n, i) {
  const r = GT0(t, e, n, i),
    s = r.length && r[0].preserveFocus || !1,
    o = {
      groupedEditors: [],
      preserveFocus: s
    };
  for (const a of r) {
    const l = VT0(a, n);
    if (!l) continue;
    const {
      group: c,
      editor: u
    } = l;
    let d;
    for (const h of o.groupedEditors) if (h.group.id === c.id) {
      d = h;
      break;
    }
    d || (d = {
      group: c,
      editors: []
    }, o.groupedEditors.push(d)), u && d.editors.push(u);
  }
  return o;
}
function GT0(t, e, n, i) {
  const r = i.lastFocusedList;
  let s = r instanceof F6 && r.getHTMLElement() === Y0(),
    o = zT0(t, s, e, n, i);
  if (!o) {
    const l = tDn(n),
      c = l.activeEditor;
    o = {
      groupId: l.id,
      editorIndex: c ? l.getIndexOfEditor(c) : void 0
    }, s = !1;
  }
  const a = Qng(o, s, e, n, i);
  return qT0(o, a);
}
function qT0(t, e) {
  if (e.length <= 1) return e;
  const n = e.findIndex(i => i.groupId === t.groupId && i.editorIndex === t.editorIndex);
  if (n !== -1) e.splice(n, 1), e.unshift(t);else if (t.editorIndex === void 0) e.unshift(t);else throw new Error("Editor context not found in multi editor context");
  return e;
}
function zT0(t, e, n, i, r) {
  const s = t.filter(o => pMr(o) || st.isUri(o));
  for (const o of s) if (pMr(o)) return o;
  for (const o of s) {
    const a = n.findEditors(o);
    if (a.length) {
      const l = a[0],
        c = i.getGroup(l.groupId);
      return {
        groupId: l.groupId,
        editorIndex: c?.getIndexOfEditor(l.editor)
      };
    }
  }
  if (e) {
    const o = r.lastFocusedList;
    for (const a of o.getFocusedElements()) if (Zng(a)) return hAl(a, void 0, i);
  }
}
function Qng(t, e, n, i, r) {
  if (e) {
    const o = r.lastFocusedList.getSelectedElements().filter(Zng);
    if (o.length > 1) return o.map(a => hAl(a, t.preserveFocus, i));
    if (o.length === 0) return Qng(t, !1, n, i, r);
  } else {
    const s = i.getGroup(t.groupId),
      o = t.editorIndex !== void 0 ? s?.getEditorByIndex(t.editorIndex) : s?.activeEditor;
    if (s && o && s.isSelected(o)) return s.selectedEditors.map(a => hAl({
      editor: a,
      groupId: s.id
    }, t.preserveFocus, i));
  }
  return [t];
}
function hAl(t, e, n) {
  if (Xna(t)) return {
    groupId: t.id,
    editorIndex: void 0,
    preserveFocus: e
  };
  const i = n.getGroup(t.groupId);
  return {
    groupId: t.groupId,
    editorIndex: i ? i.getIndexOfEditor(t.editor) : -1,
    preserveFocus: e
  };
}
function Zng(t) {
  return Xna(t) || Vna(t);
}
function VT0(t, e) {
  const n = e.getGroup(t.groupId);
  if (!n) return;
  if (t.editorIndex === void 0) return {
    group: n,
    editor: void 0
  };
  const i = n.getEditorByIndex(t.editorIndex);
  return {
    group: n,
    editor: i
  };
}
var fDi = L({
  "editorCommandsContext.js"() {
    "use strict";

    E(), qn(), mRe(), Sn(), cd(), vxt(), Nd();
  }
});