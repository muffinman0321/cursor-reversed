var _pathSepMarker = isWindows ? 1 : void 0,
  Uri = class extends URI {
    constructor() {
      super(...arguments), this._formatted = null, this._fsPath = null;
    }
    get fsPath() {
      return this._fsPath || (this._fsPath = uriToFsPath(this, !1)), this._fsPath;
    }
    toString(e = !1) {
      return e ? _asFormatted(this, !0) : (this._formatted || (this._formatted = _asFormatted(this, !1)), this._formatted);
    }
    toJSON() {
      const e = {
        $mid: 1
      };
      return this._fsPath && (e.fsPath = this._fsPath, e._sep = _pathSepMarker), this._formatted && (e.external = this._formatted), this.path && (e.path = this.path), this.scheme && (e.scheme = this.scheme), this.authority && (e.authority = this.authority), this.query && (e.query = this.query), this.fragment && (e.fragment = this.fragment), e;
    }
  },
  encodeTable = {
    58: "%3A",
    47: "%2F",
    63: "%3F",
    35: "%23",
    91: "%5B",
    93: "%5D",
    64: "%40",
    33: "%21",
    36: "%24",
    38: "%26",
    39: "%27",
    40: "%28",
    41: "%29",
    42: "%2A",
    43: "%2B",
    44: "%2C",
    59: "%3B",
    61: "%3D",
    32: "%20"
  };
function encodeURIComponentFast(e, a, n) {
  let t,
    s = -1;
  for (let r = 0; r < e.length; r++) {
    const o = e.charCodeAt(r);
    if (o >= 97 && o <= 122 || o >= 65 && o <= 90 || o >= 48 && o <= 57 || o === 45 || o === 46 || o === 95 || o === 126 || a && o === 47 || n && o === 91 || n && o === 93 || n && o === 58) s !== -1 && (t += encodeURIComponent(e.substring(s, r)), s = -1), t !== void 0 && (t += e.charAt(r));else {
      t === void 0 && (t = e.substr(0, r));
      const i = encodeTable[o];
      i !== void 0 ? (s !== -1 && (t += encodeURIComponent(e.substring(s, r)), s = -1), t += i) : s === -1 && (s = r);
    }
  }
  return s !== -1 && (t += encodeURIComponent(e.substring(s))), t !== void 0 ? t : e;
}
function encodeURIComponentMinimal(e) {
  let a;
  for (let n = 0; n < e.length; n++) {
    const t = e.charCodeAt(n);
    t === 35 || t === 63 ? (a === void 0 && (a = e.substr(0, n)), a += encodeTable[t]) : a !== void 0 && (a += e[n]);
  }
  return a !== void 0 ? a : e;
}
function uriToFsPath(e, a) {
  let n;
  return e.authority && e.path.length > 1 && e.scheme === "file" ? n = `//${e.authority}${e.path}` : e.path.charCodeAt(0) === 47 && (e.path.charCodeAt(1) >= 65 && e.path.charCodeAt(1) <= 90 || e.path.charCodeAt(1) >= 97 && e.path.charCodeAt(1) <= 122) && e.path.charCodeAt(2) === 58 ? a ? n = e.path.substr(1) : n = e.path[1].toLowerCase() + e.path.substr(2) : n = e.path, isWindows && (n = n.replace(/\//g, "\\")), n;
}
function _asFormatted(e, a) {
  const n = a ? encodeURIComponentMinimal : encodeURIComponentFast;
  let t = "",
    {
      scheme: s,
      authority: r,
      path: o,
      query: i,
      fragment: l
    } = e;
  if (s && (t += s, t += ":"), (r || s === "file") && (t += _slash, t += _slash), r) {
    let m = r.indexOf("@");
    if (m !== -1) {
      const d = r.substr(0, m);
      r = r.substr(m + 1), m = d.lastIndexOf(":"), m === -1 ? t += n(d, !1, !1) : (t += n(d.substr(0, m), !1, !1), t += ":", t += n(d.substr(m + 1), !1, !0)), t += "@";
    }
    r = r.toLowerCase(), m = r.lastIndexOf(":"), m === -1 ? t += n(r, !1, !0) : (t += n(r.substr(0, m), !1, !0), t += r.substr(m));
  }
  if (o) {
    if (o.length >= 3 && o.charCodeAt(0) === 47 && o.charCodeAt(2) === 58) {
      const m = o.charCodeAt(1);
      m >= 65 && m <= 90 && (o = `/${String.fromCharCode(m + 32)}:${o.substr(3)}`);
    } else if (o.length >= 2 && o.charCodeAt(1) === 58) {
      const m = o.charCodeAt(0);
      m >= 65 && m <= 90 && (o = `${String.fromCharCode(m + 32)}:${o.substr(2)}`);
    }
    t += n(o, !0, !1);
  }
  return i && (t += "?", t += n(i, !1, !1)), l && (t += "#", t += a ? l : encodeURIComponentFast(l, !1, !1)), t;
}
function decodeURIComponentGraceful(e) {
  try {
    return decodeURIComponent(e);
  } catch {
    return e.length > 3 ? e.substr(0, 3) + decodeURIComponentGraceful(e.substr(3)) : e;
  }
}
var _rEncodedAsHex = /(%[0-9A-Za-z][0-9A-Za-z])+/g;
function percentDecode(e) {
  return e.match(_rEncodedAsHex) ? e.replace(_rEncodedAsHex, a => decodeURIComponentGraceful(a)) : e;
}
var _ProxyIdentifier = class xt {
  constructor(a) {
    this._proxyIdentifierBrand = void 0, this.sid = a, this.nid = ++xt.count;
  }
};
_ProxyIdentifier.count = 0;
var ProxyIdentifier = _ProxyIdentifier,
  identifiers = [];
function createProxyIdentifier(e) {
  const a = new ProxyIdentifier(e);
  return identifiers[a.nid] = a, a;
}
function getStringIdentifierForProxy(e) {
  return identifiers[e]?.sid ?? "$unknown";
}
var SerializableObjectWithBuffers = class {
    constructor(e) {
      this.value = e;
    }
  },
  AGENT_EXEC_SESSION_NOT_FOUND_ERROR_CODE = "AGENT_EXEC_SESSION_NOT_FOUND",
  AGENT_EXEC_STREAM_ABORTED_BEFORE_START_ERROR_CODE = "AGENT_EXEC_STREAM_ABORTED_BEFORE_START",
  WebviewMessageArrayBufferViewType = (e => (e[e.Int8Array = 1] = "Int8Array", e[e.Uint8Array = 2] = "Uint8Array", e[e.Uint8ClampedArray = 3] = "Uint8ClampedArray", e[e.Int16Array = 4] = "Int16Array", e[e.Uint16Array = 5] = "Uint16Array", e[e.Int32Array = 6] = "Int32Array", e[e.Uint32Array = 7] = "Uint32Array", e[e.Float32Array = 8] = "Float32Array", e[e.Float64Array = 9] = "Float64Array", e[e.BigInt64Array = 10] = "BigInt64Array", e[e.BigUint64Array = 11] = "BigUint64Array", e))(WebviewMessageArrayBufferViewType || {}),
  CandidatePortSource = (e => (e[e.None = 0] = "None", e[e.Process = 1] = "Process", e[e.Output = 2] = "Output", e[e.Hybrid = 3] = "Hybrid", e))(CandidatePortSource || {}),
  _IdObject = class Ft {
    static mixin(a) {
      return a._id = Ft._n++, a;
    }
  };
_IdObject._n = 0;
var ISuggestDataDtoField = (e => (e.label = "a", e.kind = "b", e.detail = "c", e.documentation = "d", e.sortText = "e", e.filterText = "f", e.preselect = "g", e.insertText = "h", e.insertTextRules = "i", e.range = "j", e.commitCharacters = "k", e.additionalTextEdits = "l", e.kindModifier = "m", e.commandIdent = "n", e.commandId = "o", e.commandArguments = "p", e))(ISuggestDataDtoField || {}),
  ISuggestResultDtoField = (e => (e.defaultRanges = "a", e.completions = "b", e.isIncomplete = "c", e.duration = "d", e))(ISuggestResultDtoField || {}),
  MainContext = {
    MainThreadAuthentication: createProxyIdentifier("MainThreadAuthentication"),
    MainThreadBulkEdits: createProxyIdentifier("MainThreadBulkEdits"),
    MainThreadClipboard: createProxyIdentifier("MainThreadClipboard"),
    MainThreadCommands: createProxyIdentifier("MainThreadCommands"),
    MainThreadComments: createProxyIdentifier("MainThreadComments"),
    MainThreadConfiguration: createProxyIdentifier("MainThreadConfiguration"),
    MainThreadConsole: createProxyIdentifier("MainThreadConsole"),
    MainThreadDebugService: createProxyIdentifier("MainThreadDebugService"),
    MainThreadDecorations: createProxyIdentifier("MainThreadDecorations"),
    MainThreadDiagnostics: createProxyIdentifier("MainThreadDiagnostics"),
    MainThreadDialogs: createProxyIdentifier("MainThreadDiaglogs"),
    MainThreadDocuments: createProxyIdentifier("MainThreadDocuments"),
    MainThreadDocumentContentProviders: createProxyIdentifier("MainThreadDocumentContentProviders"),
    MainThreadTextEditors: createProxyIdentifier("MainThreadTextEditors"),
    MainThreadEditorInsets: createProxyIdentifier("MainThreadEditorInsets"),
    MainThreadEditorTabs: createProxyIdentifier("MainThreadEditorTabs"),
    MainThreadErrors: createProxyIdentifier("MainThreadErrors"),
    MainThreadTreeViews: createProxyIdentifier("MainThreadTreeViews"),
    MainThreadDownloadService: createProxyIdentifier("MainThreadDownloadService"),
    MainThreadLanguageFeatures: createProxyIdentifier("MainThreadLanguageFeatures"),
    MainThreadLanguages: createProxyIdentifier("MainThreadLanguages"),
    MainThreadLogger: createProxyIdentifier("MainThreadLogger"),
    MainThreadMessageService: createProxyIdentifier("MainThreadMessageService"),
    MainThreadOutputService: createProxyIdentifier("MainThreadOutputService"),
    MainThreadProgress: createProxyIdentifier("MainThreadProgress"),
    MainThreadQuickDiff: createProxyIdentifier("MainThreadQuickDiff"),
    MainThreadQuickOpen: createProxyIdentifier("MainThreadQuickOpen"),
    MainThreadStatusBar: createProxyIdentifier("MainThreadStatusBar"),
    MainThreadSecretState: createProxyIdentifier("MainThreadSecretState"),
    MainThreadStorage: createProxyIdentifier("MainThreadStorage"),
    MainThreadSpeech: createProxyIdentifier("MainThreadSpeechProvider"),
    MainThreadTelemetry: createProxyIdentifier("MainThreadTelemetry"),
    MainThreadTerminalService: createProxyIdentifier("MainThreadTerminalService"),
    MainThreadTerminalShellIntegration: createProxyIdentifier("MainThreadTerminalShellIntegration"),
    MainThreadWebviews: createProxyIdentifier("MainThreadWebviews"),
    MainThreadWebviewPanels: createProxyIdentifier("MainThreadWebviewPanels"),
    MainThreadWebviewViews: createProxyIdentifier("MainThreadWebviewViews"),
    MainThreadCustomEditors: createProxyIdentifier("MainThreadCustomEditors"),
    MainThreadUrls: createProxyIdentifier("MainThreadUrls"),
    MainThreadUriOpeners: createProxyIdentifier("MainThreadUriOpeners"),
    MainThreadProfileContentHandlers: createProxyIdentifier("MainThreadProfileContentHandlers"),
    MainThreadWorkspace: createProxyIdentifier("MainThreadWorkspace"),
    MainThreadFileSystem: createProxyIdentifier("MainThreadFileSystem"),
    MainThreadFileSystemEventService: createProxyIdentifier("MainThreadFileSystemEventService"),
    MainThreadExtensionService: createProxyIdentifier("MainThreadExtensionService"),
    MainThreadSCM: createProxyIdentifier("MainThreadSCM"),
    MainThreadSearch: createProxyIdentifier("MainThreadSearch"),
    MainThreadShare: createProxyIdentifier("MainThreadShare"),
    MainThreadTask: createProxyIdentifier("MainThreadTask"),
    MainThreadWindow: createProxyIdentifier("MainThreadWindow"),
    MainThreadLabelService: createProxyIdentifier("MainThreadLabelService"),
    MainThreadNotebook: createProxyIdentifier("MainThreadNotebook"),
    MainThreadNotebookDocuments: createProxyIdentifier("MainThreadNotebookDocumentsShape"),
    MainThreadNotebookEditors: createProxyIdentifier("MainThreadNotebookEditorsShape"),
    MainThreadNotebookKernels: createProxyIdentifier("MainThreadNotebookKernels"),
    MainThreadNotebookRenderers: createProxyIdentifier("MainThreadNotebookRenderers"),
    MainThreadInteractive: createProxyIdentifier("MainThreadInteractive"),
    MainThreadTheming: createProxyIdentifier("MainThreadTheming"),
    MainThreadTunnelService: createProxyIdentifier("MainThreadTunnelService"),
    MainThreadManagedSockets: createProxyIdentifier("MainThreadManagedSockets"),
    MainThreadTimeline: createProxyIdentifier("MainThreadTimeline"),
    MainThreadTesting: createProxyIdentifier("MainThreadTesting"),
    MainThreadLocalization: createProxyIdentifier("MainThreadLocalizationShape"),
    MainThreadMcp: createProxyIdentifier("MainThreadMcpShape"),
    MainThreadAiRelatedInformation: createProxyIdentifier("MainThreadAiRelatedInformation"),
    MainThreadAiEmbeddingVector: createProxyIdentifier("MainThreadAiEmbeddingVector"),
    MainThreadCursor: createProxyIdentifier("MainThreadCursor"),
    MainThreadCursorAgentHost: createProxyIdentifier("MainThreadCursorAgentHost"),
    MainThreadAgentHostModule: createProxyIdentifier("MainThreadAgentHostModule"),
    MainThreadAgentHostTurns: createProxyIdentifier("MainThreadAgentHostTurns"),
    MainThreadShellExec: createProxyIdentifier("MainThreadShellExec"),
    MainThreadCursorExplorerProviderService: createProxyIdentifier("MainThreadCursorExplorerProviderService"),
    MainThreadSocketProvider: createProxyIdentifier("MainThreadSocketProvider"),
    MainThreadSocketConsumer: createProxyIdentifier("MainThreadSocketConsumer"),
    MainThreadCheckoutProvider: createProxyIdentifier("MainThreadCheckoutProvider")
  },
  ExtHostContext = {
    ExtHostCommands: createProxyIdentifier("ExtHostCommands"),
    ExtHostConfiguration: createProxyIdentifier("ExtHostConfiguration"),
    ExtHostDiagnostics: createProxyIdentifier("ExtHostDiagnostics"),
    ExtHostDebugService: createProxyIdentifier("ExtHostDebugService"),
    ExtHostDecorations: createProxyIdentifier("ExtHostDecorations"),
    ExtHostDocumentsAndEditors: createProxyIdentifier("ExtHostDocumentsAndEditors"),
    ExtHostDocuments: createProxyIdentifier("ExtHostDocuments"),
    ExtHostDocumentContentProviders: createProxyIdentifier("ExtHostDocumentContentProviders"),
    ExtHostDocumentSaveParticipant: createProxyIdentifier("ExtHostDocumentSaveParticipant"),
    ExtHostEditors: createProxyIdentifier("ExtHostEditors"),
    ExtHostTreeViews: createProxyIdentifier("ExtHostTreeViews"),
    ExtHostFileSystem: createProxyIdentifier("ExtHostFileSystem"),
    ExtHostFileSystemInfo: createProxyIdentifier("ExtHostFileSystemInfo"),
    ExtHostFileSystemEventService: createProxyIdentifier("ExtHostFileSystemEventService"),
    ExtHostLanguages: createProxyIdentifier("ExtHostLanguages"),
    ExtHostLanguageFeatures: createProxyIdentifier("ExtHostLanguageFeatures"),
    ExtHostQuickOpen: createProxyIdentifier("ExtHostQuickOpen"),
    ExtHostQuickDiff: createProxyIdentifier("ExtHostQuickDiff"),
    ExtHostStatusBar: createProxyIdentifier("ExtHostStatusBar"),
    ExtHostShare: createProxyIdentifier("ExtHostShare"),
    ExtHostExtensionService: createProxyIdentifier("ExtHostExtensionService"),
    ExtHostLogLevelServiceShape: createProxyIdentifier("ExtHostLogLevelServiceShape"),
    ExtHostTerminalService: createProxyIdentifier("ExtHostTerminalService"),
    ExtHostTerminalShellIntegration: createProxyIdentifier("ExtHostTerminalShellIntegration"),
    ExtHostSCM: createProxyIdentifier("ExtHostSCM"),
    ExtHostSearch: createProxyIdentifier("ExtHostSearch"),
    ExtHostTask: createProxyIdentifier("ExtHostTask"),
    ExtHostWorkspace: createProxyIdentifier("ExtHostWorkspace"),
    ExtHostWindow: createProxyIdentifier("ExtHostWindow"),
    ExtHostWebviews: createProxyIdentifier("ExtHostWebviews"),
    ExtHostWebviewPanels: createProxyIdentifier("ExtHostWebviewPanels"),
    ExtHostCustomEditors: createProxyIdentifier("ExtHostCustomEditors"),
    ExtHostWebviewViews: createProxyIdentifier("ExtHostWebviewViews"),
    ExtHostEditorInsets: createProxyIdentifier("ExtHostEditorInsets"),
    ExtHostEditorTabs: createProxyIdentifier("ExtHostEditorTabs"),
    ExtHostProgress: createProxyIdentifier("ExtHostProgress"),
    ExtHostComments: createProxyIdentifier("ExtHostComments"),
    ExtHostSecretState: createProxyIdentifier("ExtHostSecretState"),
    ExtHostStorage: createProxyIdentifier("ExtHostStorage"),
    ExtHostUrls: createProxyIdentifier("ExtHostUrls"),
    ExtHostUriOpeners: createProxyIdentifier("ExtHostUriOpeners"),
    ExtHostProfileContentHandlers: createProxyIdentifier("ExtHostProfileContentHandlers"),
    ExtHostOutputService: createProxyIdentifier("ExtHostOutputService"),
    ExtHostLabelService: createProxyIdentifier("ExtHostLabelService"),
    ExtHostNotebook: createProxyIdentifier("ExtHostNotebook"),
    ExtHostNotebookDocuments: createProxyIdentifier("ExtHostNotebookDocuments"),
    ExtHostNotebookEditors: createProxyIdentifier("ExtHostNotebookEditors"),
    ExtHostNotebookKernels: createProxyIdentifier("ExtHostNotebookKernels"),
    ExtHostNotebookRenderers: createProxyIdentifier("ExtHostNotebookRenderers"),
    ExtHostNotebookDocumentSaveParticipant: createProxyIdentifier("ExtHostNotebookDocumentSaveParticipant"),
    ExtHostInteractive: createProxyIdentifier("ExtHostInteractive"),
    ExtHostSpeech: createProxyIdentifier("ExtHostSpeech"),
    ExtHostEmbeddings: createProxyIdentifier("ExtHostEmbeddings"),
    ExtHostAiRelatedInformation: createProxyIdentifier("ExtHostAiRelatedInformation"),
    ExtHostAiEmbeddingVector: createProxyIdentifier("ExtHostAiEmbeddingVector"),
    ExtHostTheming: createProxyIdentifier("ExtHostTheming"),
    ExtHostTunnelService: createProxyIdentifier("ExtHostTunnelService"),
    ExtHostManagedSockets: createProxyIdentifier("ExtHostManagedSockets"),
    ExtHostAuthentication: createProxyIdentifier("ExtHostAuthentication"),
    ExtHostTimeline: createProxyIdentifier("ExtHostTimeline"),
    ExtHostTesting: createProxyIdentifier("ExtHostTesting"),
    ExtHostTelemetry: createProxyIdentifier("ExtHostTelemetry"),
    ExtHostLocalization: createProxyIdentifier("ExtHostLocalization"),
    ExtHostMcp: createProxyIdentifier("ExtHostMcp"),
    ExtHostCursor: createProxyIdentifier("ExtHostCursor"),
    ExtHostCursorAgentHost: createProxyIdentifier("ExtHostCursorAgentHost"),
    ExtHostAgentHostTurns: createProxyIdentifier("ExtHostAgentHostTurns"),
    ExtHostShellExec: createProxyIdentifier("ExtHostShellExec"),
    ExtHostCursorExplorerProviderService: createProxyIdentifier("ExtHostCursorExplorerProviderService"),
    ExtHostSocketProvider: createProxyIdentifier("ExtHostSocketProvider"),
    ExtHostSocketConsumer: createProxyIdentifier("ExtHostSocketConsumer"),
    ExtHostCheckoutProvider: createProxyIdentifier("ExtHostCheckoutProvider")
  };
function isPathSeparator2(e) {
  return e === 47 || e === 92;
}
function toSlashes(e) {
  return e.replace(/[\\/]/g, posix.sep);
}
function toPosixPath(e) {
  return e.indexOf("/") === -1 && (e = toSlashes(e)), /^[a-zA-Z]:(\/|$)/.test(e) && (e = "/" + e), e;
}
function getRoot(e, a = posix.sep) {
  if (!e) return "";
  const n = e.length,
    t = e.charCodeAt(0);
  if (isPathSeparator2(t)) {
    if (isPathSeparator2(e.charCodeAt(1)) && !isPathSeparator2(e.charCodeAt(2))) {
      let r = 3;
      const o = r;
      for (; r < n && !isPathSeparator2(e.charCodeAt(r)); r++);
      if (o !== r && !isPathSeparator2(e.charCodeAt(r + 1))) {
        for (r += 1; r < n; r++) if (isPathSeparator2(e.charCodeAt(r))) return e.slice(0, r + 1).replace(/[\\/]/g, a);
      }
    }
    return a;
  } else if (isWindowsDriveLetter(t) && e.charCodeAt(1) === 58) return isPathSeparator2(e.charCodeAt(2)) ? e.slice(0, 2) + a : e.slice(0, 2);
  let s = e.indexOf("://");
  if (s !== -1) {
    for (s += 3; s < n; s++) if (isPathSeparator2(e.charCodeAt(s))) return e.slice(0, s + 1);
  }
  return "";
}
var WINDOWS_INVALID_FILE_CHARS = /[\\/:\*\?"<>\|]/g,
  UNIX_INVALID_FILE_CHARS = /[/]/g,
  WINDOWS_FORBIDDEN_NAMES = /^(con|prn|aux|clock\$|nul|lpt[0-9]|com[0-9])(\.(.*?))?$/i;
function isValidBasename(e, a = isWindows) {
  const n = a ? WINDOWS_INVALID_FILE_CHARS : UNIX_INVALID_FILE_CHARS;
  return !(!e || e.length === 0 || /^\s+$/.test(e) || (n.lastIndex = 0, n.test(e)) || a && WINDOWS_FORBIDDEN_NAMES.test(e) || e === "." || e === ".." || a && e[e.length - 1] === "." || a && e.length !== e.trim().length || e.length > 255);
}
function prefixEqualCaseSensitive(e, a, n) {
  return n === 0 ? !0 : e.charCodeAt(0) !== a.charCodeAt(0) ? !1 : n === 1 ? !0 : e.charCodeAt(n - 1) !== a.charCodeAt(n - 1) ? !1 : e.startsWith(a);
}
function prefixEqualIgnoreCase(e, a, n) {
  for (let t = 0; t < n; t++) {
    let s = e.charCodeAt(t),
      r = a.charCodeAt(t);
    if (s !== r) {
      if (s >= 128 || r >= 128) return compareSubstringIgnoreCase(e, a, t, n, t, n) === 0;
      if (s >= 97 && s <= 122 && (s -= 32), r >= 97 && r <= 122 && (r -= 32), s !== r) return !1;
    }
  }
  return !0;
}
function isEqualOrParent(e, a, n, t = sep) {
  if (e === a) return !0;
  if (!e || !a) return !1;
  const s = e.length,
    r = a.length;
  if (r > s) return !1;
  const o = t.charCodeAt(0),
    i = a.charCodeAt(r - 1) === o;
  if (r < s && !i && e.charCodeAt(r) !== o) return !1;
  if (n) {
    if (!prefixEqualIgnoreCase(e, a, r)) return !1;
  } else if (!prefixEqualCaseSensitive(e, a, r)) return !1;
  return r === s || i ? !0 : e.charCodeAt(r) === o;
}
function isWindowsDriveLetter(e) {
  return e >= 65 && e <= 90 || e >= 97 && e <= 122;
}
function hasDriveLetter(e, a = isWindows) {
  return a ? isWindowsDriveLetter(e.charCodeAt(0)) && e.charCodeAt(1) === 58 : !1;
}
function originalFSPath(e) {
  return uriToFsPath(e, !0);
}
var ExtUri = class {
    constructor(e) {
      this._ignorePathCasing = e;
    }
    compare(e, a, n = !1) {
      return e === a ? 0 : compare(this.getComparisonKey(e, n), this.getComparisonKey(a, n));
    }
    isEqual(e, a, n = !1) {
      return e === a ? !0 : !e || !a ? !1 : this.getComparisonKey(e, n) === this.getComparisonKey(a, n);
    }
    getComparisonKey(e, a = !1) {
      return e.with({
        path: this._ignorePathCasing(e) ? e.path.toLowerCase() : void 0,
        fragment: a ? null : void 0
      }).toString();
    }
    ignorePathCasing(e) {
      return this._ignorePathCasing(e);
    }
    isEqualOrParent(e, a, n = !1) {
      if (e.scheme === a.scheme) {
        if (e.scheme === Schemas.file) return isEqualOrParent(originalFSPath(e), originalFSPath(a), this._ignorePathCasing(e)) && e.query === a.query && (n || e.fragment === a.fragment);
        if (isEqualAuthority(e.authority, a.authority)) return isEqualOrParent(e.path, a.path, this._ignorePathCasing(e), "/") && e.query === a.query && (n || e.fragment === a.fragment);
      }
      return !1;
    }
    joinPath(e, ...a) {
      return URI.joinPath(e, ...a);
    }
    basenameOrAuthority(e) {
      return basename2(e) || e.authority;
    }
    basename(e) {
      return posix.basename(e.path);
    }
    extname(e) {
      return posix.extname(e.path);
    }
    dirname(e) {
      if (e.path.length === 0) return e;
      let a;
      return e.scheme === Schemas.file ? a = URI.file(dirname(originalFSPath(e))).path : (a = posix.dirname(e.path), e.authority && a.length && a.charCodeAt(0) !== 47 && (console.error(`dirname("${e.toString})) resulted in a relative path`), a = "/")), e.with({
        path: a
      });
    }
    normalizePath(e) {
      if (!e.path.length) return e;
      let a;
      return e.scheme === Schemas.file ? a = URI.file(normalize(originalFSPath(e))).path : a = posix.normalize(e.path), e.with({
        path: a
      });
    }
    relativePath(e, a) {
      if (e.scheme !== a.scheme || !isEqualAuthority(e.authority, a.authority)) return;
      if (e.scheme === Schemas.file) {
        const s = relative(originalFSPath(e), originalFSPath(a));
        return isWindows ? toSlashes(s) : s;
      }
      let n = e.path || "/";
      const t = a.path || "/";
      if (this._ignorePathCasing(e)) {
        let s = 0;
        for (const r = Math.min(n.length, t.length); s < r && !(n.charCodeAt(s) !== t.charCodeAt(s) && n.charAt(s).toLowerCase() !== t.charAt(s).toLowerCase()); s++);
        n = t.substr(0, s) + n.substr(s);
      }
      return posix.relative(n, t);
    }
    resolvePath(e, a) {
      if (e.scheme === Schemas.file) {
        const n = URI.file(resolve(originalFSPath(e), a));
        return e.with({
          authority: n.authority,
          path: n.path
        });
      }
      return a = toPosixPath(a), e.with({
        path: posix.resolve(e.path, a)
      });
    }
    isAbsolutePath(e) {
      return !!e.path && e.path[0] === "/";
    }
    isEqualAuthority(e, a) {
      return e === a || e !== void 0 && a !== void 0 && equalsIgnoreCase(e, a);
    }
    hasTrailingPathSeparator(e, a = sep) {
      if (e.scheme === Schemas.file) {
        const n = originalFSPath(e);
        return n.length > getRoot(n).length && n[n.length - 1] === a;
      } else {
        const n = e.path;
        return n.length > 1 && n.charCodeAt(n.length - 1) === 47 && !/^[a-zA-Z]:(\/$|\\$)/.test(e.fsPath);
      }
    }
    removeTrailingPathSeparator(e, a = sep) {
      return hasTrailingPathSeparator(e, a) ? e.with({
        path: e.path.substr(0, e.path.length - 1)
      }) : e;
    }
    addTrailingPathSeparator(e, a = sep) {
      let n = !1;
      if (e.scheme === Schemas.file) {
        const t = originalFSPath(e);
        n = t !== void 0 && t.length === getRoot(t).length && t[t.length - 1] === a;
      } else {
        a = "/";
        const t = e.path;
        n = t.length === 1 && t.charCodeAt(t.length - 1) === 47;
      }
      return !n && !hasTrailingPathSeparator(e, a) ? e.with({
        path: e.path + "/"
      }) : e;
    }
  },
  extUri = new ExtUri(() => !1),
  extUriBiasedIgnorePathCase = new ExtUri(e => e.scheme === Schemas.file ? !isLinux : !0),
  extUriIgnorePathCase = new ExtUri(e => !0),
  isEqual = extUri.isEqual.bind(extUri),
  isEqualOrParent2 = extUri.isEqualOrParent.bind(extUri),
  getComparisonKey = extUri.getComparisonKey.bind(extUri),
  basenameOrAuthority = extUri.basenameOrAuthority.bind(extUri),
  basename2 = extUri.basename.bind(extUri),
  extname2 = extUri.extname.bind(extUri),
  dirname2 = extUri.dirname.bind(extUri),
  joinPath = extUri.joinPath.bind(extUri),
  normalizePath = extUri.normalizePath.bind(extUri),
  relativePath = extUri.relativePath.bind(extUri),
  resolvePath = extUri.resolvePath.bind(extUri),
  isAbsolutePath = extUri.isAbsolutePath.bind(extUri),
  isEqualAuthority = extUri.isEqualAuthority.bind(extUri),
  hasTrailingPathSeparator = extUri.hasTrailingPathSeparator.bind(extUri),
  removeTrailingPathSeparator = extUri.removeTrailingPathSeparator.bind(extUri),
  addTrailingPathSeparator = extUri.addTrailingPathSeparator.bind(extUri),
  DataUri;
(e => {
  e.META_DATA_LABEL = "label", e.META_DATA_DESCRIPTION = "description", e.META_DATA_SIZE = "size", e.META_DATA_MIME = "mime";
  function a(n) {
    const t = new Map();
    n.path.substring(n.path.indexOf(";") + 1, n.path.lastIndexOf(";")).split(";").forEach(o => {
      const [i, l] = o.split(":");
      i && l && t.set(i, l);
    });
    const r = n.path.substring(0, n.path.indexOf(";"));
    return r && t.set(e.META_DATA_MIME, r), t;
  }
  e.parseMetaData = a;
})(DataUri || (DataUri = {}));
var MicrotaskDelay = Symbol("MicrotaskDelay");
function isThenable(e) {
  return !!e && typeof e.then == "function";
}
function createCancelablePromise(e) {
  const a = new CancellationTokenSource(),
    n = e(a.token);
  let t = !1;
  const s = new Promise((r, o) => {
    const i = a.token.onCancellationRequested(() => {
      t = !0, i.dispose(), o(new CancellationError());
    });
    Promise.resolve(n).then(l => {
      i.dispose(), a.dispose(), t ? isDisposable(l) && l.dispose() : r(l);
    }, l => {
      i.dispose(), a.dispose(), o(l);
    });
  });
  return new class {
    cancel() {
      a.cancel(), a.dispose();
    }
    then(r, o) {
      return s.then(r, o);
    }
    catch(r) {
      return this.then(void 0, r);
    }
    finally(r) {
      return s.finally(r);
    }
  }();
}
function raceCancellation(e, a, n) {
  return new Promise((t, s) => {
    const r = a.onCancellationRequested(() => {
      r.dispose(), t(n);
    });
    e.then(t, s).finally(() => r.dispose());
  });
}
function raceCancellationError(e, a) {
  return new Promise((n, t) => {
    const s = a.onCancellationRequested(() => {
      s.dispose(), t(new CancellationError());
    });
    e.then(n, t).finally(() => s.dispose());
  });
}
function raceTimeout(e, a, n) {
  let t;
  const s = setTimeout(() => {
    t?.(void 0), n?.();
  }, a);
  return Promise.race([e.finally(() => clearTimeout(s)), new Promise(r => t = r)]);
}
function asPromise(e) {
  return new Promise((a, n) => {
    const t = e();
    isThenable(t) ? t.then(a, n) : a(t);
  });
}
function promiseWithResolvers() {
  let e, a;
  return {
    promise: new Promise((t, s) => {
      e = t, a = s;
    }),
    resolve: e,
    reject: a
  };
}
var Throttler = class {
    constructor() {
      this.isDisposed = !1, this.activePromise = null, this.queuedPromise = null, this.queuedPromiseFactory = null;
    }
    queue(e) {
      if (this.isDisposed) return Promise.reject(new Error("Throttler is disposed"));
      if (this.activePromise) {
        if (this.queuedPromiseFactory = e, !this.queuedPromise) {
          const a = () => {
            if (this.queuedPromise = null, this.isDisposed) return;
            const n = this.queue(this.queuedPromiseFactory);
            return this.queuedPromiseFactory = null, n;
          };
          this.queuedPromise = new Promise(n => {
            this.activePromise.then(a, a).then(n);
          });
        }
        return new Promise((a, n) => {
          this.queuedPromise.then(a, n);
        });
      }
      return this.activePromise = e(), new Promise((a, n) => {
        this.activePromise.then(t => {
          this.activePromise = null, a(t);
        }, t => {
          this.activePromise = null, n(t);
        });
      });
    }
    dispose() {
      this.isDisposed = !0;
    }
  },
  Sequencer = class {
    constructor() {
      this.current = Promise.resolve(null);
    }
    queue(e) {
      return this.current = this.current.then(() => e(), () => e());
    }
  },
  timeoutDeferred = (e, a) => {
    let n = !0;
    const t = setTimeout(() => {
      n = !1, a();
    }, e);
    return {
      isTriggered: () => n,
      dispose: () => {
        clearTimeout(t), n = !1;
      }
    };
  },
  microtaskDeferred = e => {
    let a = !0;
    return queueMicrotask(() => {
      a && (a = !1, e());
    }), {
      isTriggered: () => a,
      dispose: () => {
        a = !1;
      }
    };
  },
  Delayer = class {
    constructor(e) {
      this.defaultDelay = e, this._isDisposed = !1, this.deferred = null, this.completionPromise = null, this.doResolve = null, this.doReject = null, this.task = null;
    }
    trigger(e, a = this.defaultDelay) {
      if (this._isDisposed) return Promise.reject(new CancellationError());
      this.task = e, this.cancelTimeout(), this.completionPromise || (this.completionPromise = new Promise((t, s) => {
        this.doResolve = t, this.doReject = s;
      }).then(() => {
        if (this.completionPromise = null, this.doResolve = null, this.task) {
          const t = this.task;
          return this.task = null, t();
        }
      }));
      const n = () => {
        this.deferred = null, this.doResolve?.(null);
      };
      return this.deferred = a === MicrotaskDelay ? microtaskDeferred(n) : timeoutDeferred(a, n), this.completionPromise;
    }
    isTriggered() {
      return !!this.deferred?.isTriggered();
    }
    cancel() {
      this.cancelTimeout(), this.completionPromise && (this.doReject?.(new CancellationError()), this.completionPromise = null);
    }
    cancelTimeout() {
      this.deferred?.dispose(), this.deferred = null;
    }
    dispose() {
      this._isDisposed = !0, this.cancel();
    }
  },
  ThrottledDelayer = class {
    constructor(e) {
      this.delayer = new Delayer(e), this.throttler = new Throttler();
    }
    trigger(e, a) {
      return this.delayer.trigger(() => this.throttler.queue(e), a);
    }
    isTriggered() {
      return this.delayer.isTriggered();
    }
    cancel() {
      this.delayer.cancel();
    }
    dispose() {
      this.delayer.dispose(), this.throttler.dispose();
    }
  },
  Barrier = class {
    constructor() {
      this._isOpen = !1, this._promise = new Promise((e, a) => {
        this._completePromise = e;
      });
    }
    isOpen() {
      return this._isOpen;
    }
    open() {
      this._isOpen = !0, this._completePromise(!0);
    }
    wait() {
      return this._promise;
    }
  };
function timeout(e, a) {
  return a ? new Promise((n, t) => {
    const s = setTimeout(() => {
        r.dispose(), n();
      }, e),
      r = a.onCancellationRequested(() => {
        clearTimeout(s), r.dispose(), t(new CancellationError());
      });
  }) : createCancelablePromise(n => timeout(e, n));
}
function disposableTimeout(e, a = 0, n) {
  const t = setTimeout(() => {
      e(), n && s.dispose();
    }, a),
    s = toDisposable(() => {
      clearTimeout(t), n?.delete(s);
    });
  return n?.add(s), s;
}
var Limiter = class {
    constructor(e) {
      this._size = 0, this._isDisposed = !1, this.maxDegreeOfParalellism = e, this.outstandingPromises = [], this.runningPromises = 0, this._onDrained = new Emitter();
    }
    whenIdle() {
      return this.size > 0 ? Event2.toPromise(this.onDrained) : Promise.resolve();
    }
    get onDrained() {
      return this._onDrained.event;
    }
    get size() {
      return this._size;
    }
    queue(e) {
      if (this._isDisposed) throw new Error("Object has been disposed");
      return this._size++, new Promise((a, n) => {
        this.outstandingPromises.push({
          factory: e,
          c: a,
          e: n
        }), this.consume();
      });
    }
    consume() {
      for (; this.outstandingPromises.length && this.runningPromises < this.maxDegreeOfParalellism;) {
        const e = this.outstandingPromises.shift();
        this.runningPromises++;
        const a = e.factory();
        a.then(e.c, e.e), a.then(() => this.consumed(), () => this.consumed());
      }
    }
    consumed() {
      this._isDisposed || (this.runningPromises--, --this._size === 0 && this._onDrained.fire(), this.outstandingPromises.length > 0 && this.consume());
    }
    clear() {
      if (this._isDisposed) throw new Error("Object has been disposed");
      this.outstandingPromises.length = 0, this._size = this.runningPromises;
    }
    dispose() {
      this._isDisposed = !0, this.outstandingPromises.length = 0, this._size = 0, this._onDrained.dispose();
    }
  },
  Queue = class extends Limiter {
    constructor() {
      super(1);
    }
  },
  ResourceQueue = class {
    constructor() {
      this.queues = new Map(), this.drainers = new Set(), this.drainListeners = void 0, this.drainListenerCount = 0, this._isDisposed = !1;
    }
    async whenDrained() {
      if (this.isDrained()) return;
      const e = new DeferredPromise();
      return this.drainers.add(e), e.p;
    }
    isDrained() {
      for (const [, e] of this.queues) if (e.size > 0) return !1;
      return !0;
    }
    queueSize(e, a = extUri) {
      const n = a.getComparisonKey(e);
      return this.queues.get(n)?.size ?? 0;
    }
    queueFor(e, a, n = extUri) {
      if (this._isDisposed) return a();
      const t = n.getComparisonKey(e);
      let s = this.queues.get(t);
      if (!s) {
        s = new Queue();
        const r = this.drainListenerCount++,
          o = Event2.once(s.onDrained)(() => {
            s?.dispose(), this.queues.delete(t), this.onDidQueueDrain(), this.drainListeners?.deleteAndDispose(r), this.drainListeners?.size === 0 && (this.drainListeners.dispose(), this.drainListeners = void 0);
          });
        this.drainListeners || (this.drainListeners = new DisposableMap()), this.drainListeners.set(r, o), this.queues.set(t, s);
      }
      return s.queue(a);
    }
    onDidQueueDrain() {
      this.isDrained() && this.releaseDrainers();
    }
    releaseDrainers() {
      for (const e of this.drainers) e.complete();
      this.drainers.clear();
    }
    dispose() {
      this._isDisposed = !0;
      for (const [, e] of this.queues) e.dispose();
      this.queues.clear(), this.releaseDrainers(), this.drainListeners?.dispose(), this.drainListeners = void 0;
    }
  },
  IntervalTimer = class {
    constructor() {
      this.isDisposed = !1;
    }
    cancel() {
      this.disposable?.dispose(), this.disposable = void 0;
    }
    cancelAndSet(e, a, n = globalThis) {
      if (this.isDisposed) throw new BugIndicatingError("Calling 'cancelAndSet' on a disposed IntervalTimer");
      this.cancel();
      const t = n.setInterval(() => {
        e();
      }, a);
      this.disposable = new MutableDisposable(), this.disposable.value = toDisposable(() => {
        n.clearInterval(t);
      });
    }
    dispose() {
      this.cancel(), this.isDisposed = !0;
    }
  },
  RunOnceScheduler = class {
    constructor(e, a) {
      this.timeoutToken = -1, this.runner = e, this.timeout = a, this.timeoutHandler = this.onTimeout.bind(this);
    }
    dispose() {
      this.cancel(), this.runner = null;
    }
    cancel() {
      this.isScheduled() && (clearTimeout(this.timeoutToken), this.timeoutToken = -1);
    }
    schedule(e = this.timeout) {
      this.cancel(), this.timeoutToken = setTimeout(this.timeoutHandler, e);
    }
    get delay() {
      return this.timeout;
    }
    set delay(e) {
      this.timeout = e;
    }
    isScheduled() {
      return this.timeoutToken !== -1;
    }
    flush() {
      this.isScheduled() && (this.cancel(), this.doRun());
    }
    onTimeout() {
      this.timeoutToken = -1, this.runner && this.doRun();
    }
    doRun() {
      this.runner?.();
    }
  },
  runWhenGlobalIdle,
  _runWhenIdle;