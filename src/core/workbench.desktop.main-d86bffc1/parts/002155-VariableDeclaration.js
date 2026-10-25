var NEt,
  jrp,
  Our,
  Vrp,
  Fur,
  pHe = W({
    "amdX.js"() {
      "use strict";

      I(), hi(), qn(), Qt(), eo(), NEt = !1, jrp = class {
        constructor(e, t, n) {
          this.id = e, this.dependencies = t, this.callback = n;
        }
      }, Our = class {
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
          this._state = 2, globalThis.define = (t, n, i) => {
            typeof t != "string" && (i = n, n = t, t = null), (typeof n != "object" || !Array.isArray(n)) && (i = n, n = null), this._defineCalls.push(new jrp(t, n, i));
          }, globalThis.define.amd = !0, this._isRenderer ? this._amdPolicy = globalThis._VSCODE_WEB_PACKAGE_TTP ?? window.trustedTypes?.createPolicy("amdLoader", {
            createScriptURL(t) {
              if (t.startsWith(window.location.origin) || t.startsWith(`${ft.vscodeFileResource}://${Ryi}`)) return t;
              throw new Error(`[trusted_script_src] Invalid script url: ${t}`);
            }
          }) : this._isWebWorker && (this._amdPolicy = globalThis._VSCODE_WEB_PACKAGE_TTP ?? globalThis.trustedTypes?.createPolicy("amdLoader", {
            createScriptURL(t) {
              return t;
            }
          }));
        }
        async load(t) {
          if (this._initialize(), this._state === 3) return new Promise(o => {
            const a = zn();
            globalThis.define(a, [t], function (c) {
              o(c);
            });
          });
          const n = await (this._isWebWorker ? this._workerLoadScript(t) : this._isRenderer ? this._rendererLoadScript(t) : this._nodeJSLoadScript(t));
          if (!n) {
            console.warn(`Did not receive a define call from script ${t}`);
            return;
          }
          const i = {},
            r = [],
            s = [];
          if (Array.isArray(n.dependencies)) for (const o of n.dependencies) o === "exports" ? r.push(i) : s.push(o);
          if (s.length > 0) throw new Error(`Cannot resolve dependencies for script ${t}. The dependencies are: ${s.join(", ")}`);
          return typeof n.callback == "function" ? n.callback(...r) ?? i : n.callback;
        }
        _rendererLoadScript(t) {
          return new Promise((n, i) => {
            const r = document.createElement("script");
            r.setAttribute("async", "async"), r.setAttribute("type", "text/javascript");
            const s = () => {
                r.removeEventListener("load", o), r.removeEventListener("error", a);
              },
              o = c => {
                s(), n(this._defineCalls.pop());
              },
              a = c => {
                s(), i(c);
              };
            r.addEventListener("load", o), r.addEventListener("error", a), this._amdPolicy && (t = this._amdPolicy.createScriptURL(t)), r.setAttribute("src", t), window.document.getElementsByTagName("head")[0].appendChild(r);
          });
        }
        async _workerLoadScript(t) {
          return this._amdPolicy && (t = this._amdPolicy.createScriptURL(t)), await import(t), this._defineCalls.pop();
        }
        async _nodeJSLoadScript(t) {
          try {
            const n = (await import("fs")).default,
              i = (await import("vm")).default,
              r = (await import("module")).default,
              s = Ae.parse(t).fsPath,
              o = n.readFileSync(s).toString(),
              a = r.wrap(o.replace(/^#!.*/, ""));
            return new i.Script(a).runInThisContext().apply(), this._defineCalls.pop();
          } catch (n) {
            throw n;
          }
        }
      }, Our.INSTANCE = new Our(), Vrp = Our, Fur = new Map();
    }
  });
function mq_(e, t) {
  const n = t.minBytesRequiredForDetection ?? t.guessEncoding ? Yrp : Krp;
  return new Promise((i, r) => {
    const s = t9e(p => p.join("")),
      o = [];
    let a = 0,
      c,
      l;
    const u = new So(),
      h = async () => {
        try {
          const p = o.length,
            g = Ai.concat(o),
            f = await kq_({
              buffer: g,
              bytesRead: a
            }, t.guessEncoding, t.candidateGuessEncodings);
          if (f.seemsBinary && t.acceptTextOnly) throw new Zrp("Stream is binary but only text is accepted for decoding", 1);
          f.encoding = await t.overwriteEncoding(f.encoding), c = await Qrp.create(f.encoding);
          const v = c.write(g.buffer);
          s.write(v);
          for (let b = p; b < o.length; b++) s.write(c.write(o[b].buffer));
          o.length = 0, a = 0, i({
            stream: s,
            detected: f
          });
        } catch (p) {
          u.cancel(), s.destroy(), r(p);
        }
      };
    n9e(e, {
      onData: async p => {
        c ? s.write(c.write(p.buffer)) : (o.push(p), a += p.byteLength, a >= n && (e.pause(), await (l ??= h()), setTimeout(() => e.resume())));
      },
      onError: p => s.error(p),
      onEnd: async () => {
        c || (await (l ??= h())), s.end(c?.end());
      }
    }, u.token);
  });
}
async function gq_(e, t, n) {
  const r = (await Mz("@vscode/iconv-lite-umd", "lib/iconv-lite-umd.js")).getEncoder(f4o(t), n);
  let s = !1,
    o = !1;
  return {
    read() {
      if (o) return null;
      const a = e.read();
      if (typeof a != "string") {
        if (o = !0, !s && n?.addBOM) switch (t) {
          case I4:
          case x2e:
            return Ai.wrap(Uint8Array.from(VXt));
          case Xrt:
            return Ai.wrap(Uint8Array.from(R8n));
          case Zrt:
            return Ai.wrap(Uint8Array.from(Bur));
        }
        const c = r.end();
        return c && c.length > 0 ? (s = !0, Ai.wrap(c)) : null;
      }
      return s = !0, Ai.wrap(r.write(a));
    }
  };
}
async function fq_(e) {
  return (await Mz("@vscode/iconv-lite-umd", "lib/iconv-lite-umd.js")).encodingExists(f4o(e));
}
function f4o(e) {
  return e === x2e || e === null ? I4 : e;
}
function vq_(e, t) {
  if (!e || t < R8n.length) return null;
  const n = e.readUInt8(0),
    i = e.readUInt8(1);
  if (n === R8n[0] && i === R8n[1]) return Xrt;
  if (n === Bur[0] && i === Bur[1]) return Zrt;
  if (t < VXt.length) return null;
  const r = e.readUInt8(2);
  return n === VXt[0] && i === VXt[1] && r === VXt[2] ? x2e : null;
}
async function _q_(e, t) {
  const n = await Mz("jschardet", "dist/jschardet.min.js"),
    i = e.slice(0, Xrp),
    r = Sq_(i.buffer);
  t && (t = id(t.map(a => yq_(a))), t.length === 0 && (t = void 0));
  let s;
  try {
    s = n.detect(r, t ? {
      detectEncodings: t
    } : void 0);
  } catch {
    return null;
  }
  if (!s || !s.encoding) return null;
  const o = s.encoding.toLowerCase();
  return 0 <= Jrp.indexOf(o) ? null : bq_(s.encoding);
}
function qrp(e) {
  return e.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
}
function bq_(e) {
  const t = qrp(e);
  return esp[t] || t;
}
function yq_(e) {
  const t = qrp(e),
    n = M8n[t];
  return n ? n.guessableName : void 0;
}
function Sq_(e) {
  let t = "";
  for (let n = 0; n < e.length; n++) t += String.fromCharCode(e[n]);
  return t;
}
function kq_({
  buffer: e,
  bytesRead: t
}, n, i) {
  let r = vq_(e, t),
    s = !1;
  if (r !== Xrt && r !== Zrt && e) {
    let o = !0,
      a = !0,
      c = !1;
    for (let l = 0; l < t && l < zrp; l++) {
      const u = l % 2 === 1,
        h = e.readUInt8(l) === 0;
      if (h && (c = !0), o && (u && !h || !u && h) && (o = !1), a && (u && h || !u && !h) && (a = !1), h && !o && !a) break;
    }
    c && (o ? r = Zrt : a ? r = Xrt : s = !0);
  }
  return n && !s && !r && e ? _q_(e.slice(0, t), i).then(o => ({
    seemsBinary: !1,
    encoding: o
  })) : {
    seemsBinary: s,
    encoding: r
  };
}
var I4,
  x2e,
  Xrt,
  Zrt,
  R8n,
  Bur,
  VXt,
  zrp,
  Krp,
  Yrp,
  Xrp,
  Zrp,
  Qrp,
  Jrp,
  esp,
  uj,
  M8n,
  D8n = W({
    "encoding.js"() {
      "use strict";

      I(), LCe(), Fo(), pHe(), Lr(), br(), I4 = "utf8", x2e = "utf8bom", Xrt = "utf16be", Zrt = "utf16le", R8n = [254, 255], Bur = [255, 254], VXt = [239, 187, 191], zrp = 512, Krp = 512, Yrp = 512 * 8, Xrp = 512 * 128, Zrp = class extends Error {
        constructor(e, t) {
          super(e), this.decodeStreamErrorKind = t;
        }
      }, Qrp = class vZm {
        constructor(t) {
          this.iconvLiteDecoder = t;
        }
        static async create(t) {
          let n;
          if (t !== I4) n = (await Mz("@vscode/iconv-lite-umd", "lib/iconv-lite-umd.js")).getDecoder(f4o(t));else {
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
          return new vZm(n);
        }
        write(t) {
          return this.iconvLiteDecoder.write(t);
        }
        end() {
          return this.iconvLiteDecoder.end();
        }
      }, Jrp = ["ascii", "utf-16", "utf-32"], esp = {
        ibm866: "cp866",
        big5: "cp950"
      }, uj = {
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
      }, M8n = (() => {
        const e = {};
        for (const t in uj) uj[t].guessableName && (e[t] = uj[t]);
        return e;
      })();
    }
  }),
  Eae,
  v4o = W({
    "untitledTextEditorModel.js"() {
      "use strict";

      I(), UXt(), El(), Gl(), Ct(), rQ(), L_(), Av(), gL(), jXt(), Dg(), Ir(), xu(), gMe(), $i(), Ls(), D8n(), Fo(), E2e(), Hp(), Eae = class extends Lye {
        constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f) {
          super(o, s, g, f), this.resource = e, this.hasAssociatedFilePath = t, this.initialValue = n, this.preferredLanguageId = i, this.preferredEncoding = r, this.workingCopyBackupService = a, this.textResourceConfigurationService = c, this.workingCopyService = l, this.textFileService = u, this.labelService = h, this.editorService = p, this._onDidChangeContent = this._register(new be()), this.onDidChangeContent = this._onDidChangeContent.event, this._onDidChangeName = this._register(new be()), this.onDidChangeName = this._onDidChangeName.event, this._onDidChangeDirty = this._register(new be()), this.onDidChangeDirty = this._onDidChangeDirty.event, this._onDidChangeEncoding = this._register(new be()), this.onDidChangeEncoding = this._onDidChangeEncoding.event, this._onDidSave = this._register(new be()), this.onDidSave = this._onDidSave.event, this._onDidRevert = this._register(new be()), this.onDidRevert = this._onDidRevert.event, this.typeId = Yrt, this.capabilities = 2, this.configuredLabelFormat = "content", this.cachedModelFirstLineWords = void 0, this.ignoreDirtyOnModelContentChange = !1, this.dirty = this.hasAssociatedFilePath || !!this.initialValue, this._register(this.workingCopyService.registerWorkingCopy(this)), i && this.setLanguageId(i), this.onConfigurationChange(void 0, !1), this.registerListeners();
        }
        get name() {
          return this.configuredLabelFormat === "content" && !this.hasAssociatedFilePath && this.cachedModelFirstLineWords ? this.cachedModelFirstLineWords : this.labelService.getUriBasenameLabel(this.resource);
        }
        registerListeners() {
          this._register(this.textResourceConfigurationService.onDidChangeConfiguration(e => this.onConfigurationChange(e, !0)));
        }
        onConfigurationChange(e, t) {
          if (!e || e.affectsConfiguration(this.resource, "files.encoding")) {
            const n = this.textResourceConfigurationService.getValue(this.resource, "files.encoding");
            this.configuredEncoding !== n && typeof n == "string" && (this.configuredEncoding = n, t && !this.preferredEncoding && this._onDidChangeEncoding.fire());
          }
          if (!e || e.affectsConfiguration(this.resource, "workbench.editor.untitled.labelFormat")) {
            const n = this.textResourceConfigurationService.getValue(this.resource, "workbench.editor.untitled.labelFormat");
            this.configuredLabelFormat !== n && (n === "content" || n === "name") && (this.configuredLabelFormat = n, t && this._onDidChangeName.fire());
          }
        }
        setLanguageId(e, t) {
          const n = e === Eae.ACTIVE_EDITOR_LANGUAGE_ID ? this.editorService.activeTextEditorLanguageId : e;
          this.preferredLanguageId = n, n && super.setLanguageId(n, t);
        }
        getLanguageId() {
          return this.textEditorModel ? this.textEditorModel.getLanguageId() : this.preferredLanguageId;
        }
        getEncoding() {
          return this.preferredEncoding || this.configuredEncoding;
        }
        async setEncoding(e) {
          const t = this.getEncoding();
          this.preferredEncoding = e, t !== this.preferredEncoding && this._onDidChangeEncoding.fire();
        }
        isDirty() {
          return this.dirty;
        }
        isModified() {
          return this.isDirty();
        }
        setDirty(e) {
          this.dirty !== e && (this.dirty = e, this._onDidChangeDirty.fire());
        }
        async save(e) {
          const t = await this.textFileService.save(this.resource, e);
          return t && this._onDidSave.fire({
            reason: e?.reason,
            source: e?.source
          }), !!t;
        }
        async revert() {
          this.ignoreDirtyOnModelContentChange = !0;
          try {
            this.updateTextEditorModel(Wyn(""));
          } finally {
            this.ignoreDirtyOnModelContentChange = !1;
          }
          this.setDirty(!1), this._onDidRevert.fire();
        }
        async backup(e) {
          let t;
          return this.isResolved() ? t = await this.textFileService.getEncodedReadable(this.resource, this.createSnapshot() ?? void 0, {
            encoding: I4
          }) : typeof this.initialValue == "string" && (t = Xts(Ai.fromString(this.initialValue))), {
            content: t
          };
        }
        async resolve() {
          let e = !1,
            t = !1;
          if (this.textEditorModel) this.updateTextEditorModel(void 0, this.preferredLanguageId);else {
            let i;
            const r = await this.workingCopyBackupService.resolve(this);
            r ? (i = r.value, t = !0) : i = nMe(Ai.fromString(this.initialValue || ""));
            const s = await hCi(await this.textFileService.getDecodedStream(this.resource, i, {
              encoding: I4
            }));
            this.createTextEditorModel(s, this.resource, this.preferredLanguageId), e = !0;
          }
          const n = al(this.textEditorModel);
          return this.installModelListeners(n), e && ((t || this.initialValue) && this.updateNameFromFirstLine(n), this.setDirty(this.hasAssociatedFilePath || !!t || !!this.initialValue), (t || this.initialValue) && this._onDidChangeContent.fire()), super.resolve();
        }
        installModelListeners(e) {
          this._register(e.onDidChangeContent(t => this.onModelContentChanged(e, t))), this._register(e.onDidChangeLanguage(() => this.onConfigurationChange(void 0, !0))), super.installModelListeners(e);
        }
        onModelContentChanged(e, t) {
          this.ignoreDirtyOnModelContentChange || (!this.hasAssociatedFilePath && e.getLineCount() === 1 && e.getLineLength(1) === 0 ? this.setDirty(!1) : this.setDirty(!0)), t.changes.some(n => (n.range.startLineNumber === 1 || n.range.endLineNumber === 1) && n.range.startColumn <= Eae.FIRST_LINE_NAME_CANDIDATE_MAX_LENGTH) && this.updateNameFromFirstLine(e), this._onDidChangeContent.fire(), this.autoDetectLanguage();
        }
        updateNameFromFirstLine(e) {
          if (this.hasAssociatedFilePath) return;
          let t,
            n = e.getValueInRange({
              startLineNumber: 1,
              endLineNumber: 1,
              startColumn: 1,
              endColumn: Eae.FIRST_LINE_NAME_CANDIDATE_MAX_LENGTH + 1
            }).trim().replace(/\s+/g, " ").replace(/\u202E/g, "");
          n = n.substr(0, h4c(n, Eae.FIRST_LINE_NAME_MAX_LENGTH)[0]), n && lbn().exec(n) && (t = n), t !== this.cachedModelFirstLineWords && (this.cachedModelFirstLineWords = t, this._onDidChangeName.fire());
        }
        isReadonly() {
          return !1;
        }
      }, Eae.FIRST_LINE_NAME_MAX_LENGTH = 40, Eae.FIRST_LINE_NAME_CANDIDATE_MAX_LENGTH = Eae.FIRST_LINE_NAME_MAX_LENGTH * 10, Eae.ACTIVE_EDITOR_LANGUAGE_ID = "${activeEditorLanguage}", Eae = re([C(5, gc), C(6, yc), C(7, wH), C(8, Fv), C(9, VM), C(10, tm), C(11, pc), C(12, hn), C(13, Ape), C(14, Cm)], Eae);
    }
  }),
  Qrt,
  qXt,
  OEt = W({
    "untitledTextEditorService.js"() {
      "use strict";

      I(), Qt(), nt(), v4o(), Sn(), Ct(), lc(), hi(), we(), Mn(), Qrt = vn("untitledTextEditorService"), qXt = class extends Ee {
        constructor(e, t) {
          super(), this.instantiationService = e, this.configurationService = t, this._onDidSave = this._register(new be()), this.onDidSave = this._onDidSave.event, this._onDidChangeDirty = this._register(new be()), this.onDidChangeDirty = this._onDidChangeDirty.event, this._onDidChangeEncoding = this._register(new be()), this.onDidChangeEncoding = this._onDidChangeEncoding.event, this._onDidCreate = this._register(new be()), this.onDidCreate = this._onDidCreate.event, this._onWillDispose = this._register(new be()), this.onWillDispose = this._onWillDispose.event, this._onDidChangeLabel = this._register(new be()), this.onDidChangeLabel = this._onDidChangeLabel.event, this.mapResourceToModel = new $c();
        }
        get(e) {
          return this.mapResourceToModel.get(e);
        }
        getValue(e) {
          return this.get(e)?.textEditorModel?.getValue();
        }
        async resolve(e) {
          const t = this.doCreateOrGet(e);
          return await t.resolve(), t;
        }
        create(e) {
          return this.doCreateOrGet(e);
        }
        doCreateOrGet(e = Object.create(null)) {
          const t = this.massageOptions(e);
          return t.untitledResource && this.mapResourceToModel.has(t.untitledResource) ? this.mapResourceToModel.get(t.untitledResource) : this.doCreate(t);
        }
        massageOptions(e) {
          const t = Object.create(null);
          if (e.associatedResource ? (t.untitledResource = Ae.from({
            scheme: ft.untitled,
            authority: e.associatedResource.authority,
            fragment: e.associatedResource.fragment,
            path: e.associatedResource.path,
            query: e.associatedResource.query
          }), t.associatedResource = e.associatedResource) : e.untitledResource?.scheme === ft.untitled && (t.untitledResource = e.untitledResource), e.languageId) t.languageId = e.languageId;else if (!t.associatedResource) {
            const n = this.configurationService.getValue();
            n.files?.defaultLanguage && (t.languageId = n.files.defaultLanguage);
          }
          return t.encoding = e.encoding, t.initialValue = e.initialValue, t;
        }
        doCreate(e) {
          let t = e.untitledResource;
          if (!t) {
            let i = 1;
            do t = Ae.from({
              scheme: ft.untitled,
              path: `Untitled-${i}`
            }), i++; while (this.mapResourceToModel.has(t));
          }
          const n = this._register(this.instantiationService.createInstance(Eae, t, !!e.associatedResource, e.initialValue, e.languageId, e.encoding));
          return this.registerModel(n), n;
        }
        registerModel(e) {
          const t = new We();
          t.add(e.onDidChangeDirty(() => this._onDidChangeDirty.fire(e))), t.add(e.onDidChangeName(() => this._onDidChangeLabel.fire(e))), t.add(e.onDidChangeEncoding(() => this._onDidChangeEncoding.fire(e))), t.add(e.onWillDispose(() => this._onWillDispose.fire(e))), It.once(e.onWillDispose)(() => {
            this.mapResourceToModel.delete(e.resource), t.dispose();
          }), this.mapResourceToModel.set(e.resource, e), this._onDidCreate.fire(e), e.isDirty() && this._onDidChangeDirty.fire(e);
        }
        isUntitledWithAssociatedResource(e) {
          return e.scheme === ft.untitled && e.path.length > 1 && !qXt.UNTITLED_WITHOUT_ASSOCIATED_RESOURCE_REGEX.test(e.path);
        }
        canDispose(e) {
          return e.isDisposed() ? !0 : this.doCanDispose(e);
        }
        async doCanDispose(e) {
          return e.isDirty() ? (await It.toPromise(e.onDidChangeDirty), this.canDispose(e)) : !0;
        }
        notifyDidSave(e, t) {
          this._onDidSave.fire({
            source: e,
            target: t
          });
        }
      }, qXt.UNTITLED_WITHOUT_ASSOCIATED_RESOURCE_REGEX = /Untitled-\d+/, qXt = re([C(0, wt), C(1, qt)], qXt), un(Qrt, qXt, 1);
    }
  });
function wq_() {
  rs.registerCommandAndKeybindingRule({
    id: $ur,
    weight: 200,
    when: Ecr,
    primary: Me.Alt | ve.F5,
    handler: (a, ...c) => t(a, c, !0)
  }), Fn.appendMenuItem(Le.CommandPalette, {
    command: {
      id: $ur,
      title: De(3354, "Go to Next Change")
    }
  }), rs.registerCommandAndKeybindingRule({
    id: Hur,
    weight: 200,
    when: Ecr,
    primary: Me.Alt | Me.Shift | ve.F5,
    handler: (a, ...c) => t(a, c, !1)
  }), Fn.appendMenuItem(Le.CommandPalette, {
    command: {
      id: Hur,
      title: De(3355, "Go to Previous Change")
    }
  });
  function e(a, c) {
    const l = a.get(hn),
      u = c.length > 0 && c[0] instanceof Ae ? c[0] : void 0;
    for (const h of [l.activeEditorPane, ...l.visibleEditorPanes]) if (h instanceof XEe && (!u || h.input instanceof rI && xc(h.input.primary.resource, u))) return h;
  }
  function t(a, c, l) {
    const u = e(a, c);
    u && u.getControl()?.goToDiff(l ? "next" : "previous");
  }
  let n;
  (a => {
    a[a.Original = 0] = "Original", a[a.Modified = 1] = "Modified", a[a.Toggle = 2] = "Toggle";
  })(n || (n = {}));
  function i(a, c, l) {
    const u = e(a, c);
    if (u) switch (l) {
      case 0:
        u.getControl()?.getOriginalEditor().focus();
        break;
      case 1:
        u.getControl()?.getModifiedEditor().focus();
        break;
      case 2:
        return u.getControl()?.getModifiedEditor().hasWidgetFocus() ? i(a, c, 0) : i(a, c, 1);
    }
  }
  function r(a, c) {
    const l = a.get(Fv),
      h = e(a, c)?.getControl()?.getModifiedEditor()?.getModel();
    if (!h) return;
    const p = "diffEditor.renderSideBySide",
      g = l.getValue(h.uri, p);
    l.updateValue(h.uri, p, !g);
  }
  function s(a, c) {
    const l = a.get(Fv),
      h = e(a, c)?.getControl()?.getModifiedEditor()?.getModel();
    if (!h) return;
    const p = "diffEditor.ignoreTrimWhitespace",
      g = l.getValue(h.uri, p);
    l.updateValue(h.uri, p, !g);
  }
  async function o(a, c) {
    const l = a.get(hn),
      u = e(a, c),
      h = u?.group,
      p = u?.input;
    if (!u || typeof h > "u" || !(p instanceof rI) || !p.modified.resource) return;
    const g = p.toUntyped({
      preserveViewState: h.id,
      preserveResource: !0
    });
    g && (p.modified.isModified() && l.findEditors({
      resource: p.modified.resource,
      typeId: p.modified.typeId,
      editorId: p.modified.editorId
    }).length === 0 && (await l.openEditor({
      ...g.modified,
      options: {
        ...g.modified.options,
        pinned: !0,
        inactive: !0
      }
    }, h)), await l.replaceEditors([{
      editor: p,
      replacement: {
        ...g,
        original: g.modified,
        modified: g.original,
        options: {
          ...g.options,
          pinned: !0
        }
      }
    }], h));
  }
  rs.registerCommandAndKeybindingRule({
    id: Uur,
    weight: 200,
    when: void 0,
    primary: void 0,
    handler: (a, ...c) => r(a, c)
  }), rs.registerCommandAndKeybindingRule({
    id: _4o,
    weight: 200,
    when: void 0,
    primary: void 0,
    handler: (a, ...c) => i(a, c, 1)
  }), rs.registerCommandAndKeybindingRule({
    id: b4o,
    weight: 200,
    when: void 0,
    primary: void 0,
    handler: (a, ...c) => i(a, c, 0)
  }), rs.registerCommandAndKeybindingRule({
    id: y4o,
    weight: 200,
    when: void 0,
    primary: void 0,
    handler: (a, ...c) => i(a, c, 2)
  }), rs.registerCommandAndKeybindingRule({
    id: S4o,
    weight: 200,
    when: void 0,
    primary: void 0,
    handler: (a, ...c) => s(a, c)
  }), rs.registerCommandAndKeybindingRule({
    id: Wur,
    weight: 200,
    when: void 0,
    primary: void 0,
    handler: (a, ...c) => o(a, c)
  }), Fn.appendMenuItem(Le.CommandPalette, {
    command: {
      id: Uur,
      title: De(3356, "Toggle Inline View"),
      category: k(3352, null)
    },
    when: sj
  }), Fn.appendMenuItem(Le.CommandPalette, {
    command: {
      id: Wur,
      title: De(3357, "Swap Left and Right Editor Side"),
      category: k(3353, null)
    },
    when: he.and(sj, Ccr)
  });
}
var Uur,
  $ur,
  Hur,
  _4o,
  b4o,
  y4o,
  tsp,
  S4o,
  Wur,
  nsp = W({
    "diffEditorCommands.js"() {
      "use strict";

      I(), Hr(), Ui(), Qt(), L_(), ut(), ni(), dn(), ob(), s4o(), Id(), Rz(), $i(), Uur = "toggle.diff.renderSideBySide", $ur = "workbench.action.compareEditor.nextChange", Hur = "workbench.action.compareEditor.previousChange", _4o = "workbench.action.compareEditor.focusPrimarySide", b4o = "workbench.action.compareEditor.focusSecondarySide", y4o = "workbench.action.compareEditor.focusOtherSide", tsp = "workbench.action.compareEditor.openSide", S4o = "toggle.diff.ignoreTrimWhitespace", Wur = "workbench.action.compareEditor.swapSides";
    }
  });
function K2(e, t, n, i) {
  const r = Cq_(e, t, n, i),
    s = r.length && r[0].preserveFocus || !1,
    o = {
      groupedEditors: [],
      preserveFocus: s
    };
  for (const a of r) {
    const c = Iq_(a, n);
    if (!c) continue;
    const {
      group: l,
      editor: u
    } = c;
    let h;
    for (const p of o.groupedEditors) if (p.group.id === l.id) {
      h = p;
      break;
    }
    h || (h = {
      group: l,
      editors: []
    }, o.groupedEditors.push(h)), u && h.editors.push(u);
  }
  return o;
}
function Cq_(e, t, n, i) {
  const r = i.lastFocusedList;
  let s = r instanceof gR && r.getHTMLElement() === mS(),
    o = Eq_(e, s, t, n, i);
  if (!o) {
    const c = GXt(n),
      l = c.activeEditor;
    o = {
      groupId: c.id,
      editorIndex: l ? c.getIndexOfEditor(l) : void 0
    }, s = !1;
  }
  const a = isp(o, s, t, n, i);
  return Tq_(o, a);
}
function Tq_(e, t) {
  if (t.length <= 1) return t;
  const n = t.findIndex(i => i.groupId === e.groupId && i.editorIndex === e.editorIndex);
  if (n !== -1) t.splice(n, 1), t.unshift(e);else if (e.editorIndex === void 0) t.unshift(e);else throw new Error("Editor context not found in multi editor context");
  return t;
}
function Eq_(e, t, n, i, r) {
  const s = e.filter(o => UEi(o) || Ae.isUri(o));
  for (const o of s) if (UEi(o)) return o;
  for (const o of s) {
    const a = n.findEditors(o);
    if (a.length) {
      const c = a[0],
        l = i.getGroup(c.groupId);
      return {
        groupId: c.groupId,
        editorIndex: l?.getIndexOfEditor(c.editor)
      };
    }
  }
  if (t) {
    const o = r.lastFocusedList;
    for (const a of o.getFocusedElements()) if (rsp(a)) return k4o(a, void 0, i);
  }
}
function isp(e, t, n, i, r) {
  if (t) {
    const o = r.lastFocusedList.getSelectedElements().filter(rsp);
    if (o.length > 1) return o.map(a => k4o(a, e.preserveFocus, i));
    if (o.length === 0) return isp(e, !1, n, i, r);
  } else {
    const s = i.getGroup(e.groupId),
      o = e.editorIndex !== void 0 ? s?.getEditorByIndex(e.editorIndex) : s?.activeEditor;
    if (s && o && s.isSelected(o)) return s.selectedEditors.map(a => k4o({
      editor: a,
      groupId: s.id
    }, e.preserveFocus, i));
  }
  return [e];
}
function k4o(e, t, n) {
  if (Hgs(e)) return {
    groupId: e.id,
    editorIndex: void 0,
    preserveFocus: t
  };
  const i = n.getGroup(e.groupId);
  return {
    groupId: e.groupId,
    editorIndex: i ? i.getIndexOfEditor(e.editor) : -1,
    preserveFocus: t
  };
}
function rsp(e) {
  return Hgs(e) || Fgs(e);
}
function Iq_(e, t) {
  const n = t.getGroup(e.groupId);
  if (!n) return;
  if (e.editorIndex === void 0) return {
    group: n,
    editor: void 0
  };
  const i = n.getEditorByIndex(e.editorIndex);
  return {
    group: n,
    editor: i
  };
}
var zXt = W({
  "editorCommandsContext.js"() {
    "use strict";

    I(), Jt(), NV(), Qt(), Nc(), Krt(), Gc();
  }
});