var eD = f((Pj, JA) => {
  function $$(t) {
    return {
      name: "N1QL",
      case_insensitive: !0,
      contains: [{
        beginKeywords: "build create index delete drop explain infer|10 insert merge prepare select update upsert|10",
        end: /;/,
        keywords: {
          keyword: ["all", "alter", "analyze", "and", "any", "array", "as", "asc", "begin", "between", "binary", "boolean", "break", "bucket", "build", "by", "call", "case", "cast", "cluster", "collate", "collection", "commit", "connect", "continue", "correlate", "cover", "create", "database", "dataset", "datastore", "declare", "decrement", "delete", "derived", "desc", "describe", "distinct", "do", "drop", "each", "element", "else", "end", "every", "except", "exclude", "execute", "exists", "explain", "fetch", "first", "flatten", "for", "force", "from", "function", "grant", "group", "gsi", "having", "if", "ignore", "ilike", "in", "include", "increment", "index", "infer", "inline", "inner", "insert", "intersect", "into", "is", "join", "key", "keys", "keyspace", "known", "last", "left", "let", "letting", "like", "limit", "lsm", "map", "mapping", "matched", "materialized", "merge", "minus", "namespace", "nest", "not", "number", "object", "offset", "on", "option", "or", "order", "outer", "over", "parse", "partition", "password", "path", "pool", "prepare", "primary", "private", "privilege", "procedure", "public", "raw", "realm", "reduce", "rename", "return", "returning", "revoke", "right", "role", "rollback", "satisfies", "schema", "select", "self", "semi", "set", "show", "some", "start", "statistics", "string", "system", "then", "to", "transaction", "trigger", "truncate", "under", "union", "unique", "unknown", "unnest", "unset", "update", "upsert", "use", "user", "using", "validate", "value", "valued", "values", "via", "view", "when", "where", "while", "with", "within", "work", "xor"],
          literal: ["true", "false", "null", "missing|5"],
          built_in: ["array_agg", "array_append", "array_concat", "array_contains", "array_count", "array_distinct", "array_ifnull", "array_length", "array_max", "array_min", "array_position", "array_prepend", "array_put", "array_range", "array_remove", "array_repeat", "array_replace", "array_reverse", "array_sort", "array_sum", "avg", "count", "max", "min", "sum", "greatest", "least", "ifmissing", "ifmissingornull", "ifnull", "missingif", "nullif", "ifinf", "ifnan", "ifnanorinf", "naninf", "neginfif", "posinfif", "clock_millis", "clock_str", "date_add_millis", "date_add_str", "date_diff_millis", "date_diff_str", "date_part_millis", "date_part_str", "date_trunc_millis", "date_trunc_str", "duration_to_str", "millis", "str_to_millis", "millis_to_str", "millis_to_utc", "millis_to_zone_name", "now_millis", "now_str", "str_to_duration", "str_to_utc", "str_to_zone_name", "decode_json", "encode_json", "encoded_size", "poly_length", "base64", "base64_encode", "base64_decode", "meta", "uuid", "abs", "acos", "asin", "atan", "atan2", "ceil", "cos", "degrees", "e", "exp", "ln", "log", "floor", "pi", "power", "radians", "random", "round", "sign", "sin", "sqrt", "tan", "trunc", "object_length", "object_names", "object_pairs", "object_inner_pairs", "object_values", "object_inner_values", "object_add", "object_put", "object_remove", "object_unwrap", "regexp_contains", "regexp_like", "regexp_position", "regexp_replace", "contains", "initcap", "length", "lower", "ltrim", "position", "repeat", "replace", "rtrim", "split", "substr", "title", "trim", "upper", "isarray", "isatom", "isboolean", "isnumber", "isobject", "isstring", "type", "toarray", "toatom", "toboolean", "tonumber", "toobject", "tostring"]
        },
        contains: [{
          className: "string",
          begin: "'",
          end: "'",
          contains: [t.BACKSLASH_ESCAPE]
        }, {
          className: "string",
          begin: '"',
          end: '"',
          contains: [t.BACKSLASH_ESCAPE]
        }, {
          className: "symbol",
          begin: "`",
          end: "`",
          contains: [t.BACKSLASH_ESCAPE]
        }, t.C_NUMBER_MODE, t.C_BLOCK_COMMENT_MODE]
      }, t.C_BLOCK_COMMENT_MODE]
    };
  }
  JA.exports = $$;
});
var nD = f((Lj, tD) => {
  function W$(t) {
    let e = {
        match: [/^\s*(?=\S)/, /[^:]+/, /:\s*/, /$/],
        className: {
          2: "attribute",
          3: "punctuation"
        }
      },
      n = {
        match: [/^\s*(?=\S)/, /[^:]*[^: ]/, /[ ]*:/, /[ ]/, /.*$/],
        className: {
          2: "attribute",
          3: "punctuation",
          5: "string"
        }
      },
      r = {
        match: [/^\s*/, />/, /[ ]/, /.*$/],
        className: {
          2: "punctuation",
          4: "string"
        }
      },
      i = {
        variants: [{
          match: [/^\s*/, /-/, /[ ]/, /.*$/]
        }, {
          match: [/^\s*/, /-$/]
        }],
        className: {
          2: "bullet",
          4: "string"
        }
      };
    return {
      name: "Nested Text",
      aliases: ["nt"],
      contains: [t.inherit(t.HASH_COMMENT_MODE, {
        begin: /^\s*(?=#)/,
        excludeBegin: !0
      }), i, r, e, n]
    };
  }
  tD.exports = W$;
});
var iD = f((kj, rD) => {
  function z$(t) {
    let e = t.regex,
      n = {
        className: "variable",
        variants: [{
          begin: /\$\d+/
        }, {
          begin: /\$\{\w+\}/
        }, {
          begin: e.concat(/[$@]/, t.UNDERSCORE_IDENT_RE)
        }]
      },
      i = {
        endsWithParent: !0,
        keywords: {
          $pattern: /[a-z_]{2,}|\/dev\/poll/,
          literal: ["on", "off", "yes", "no", "true", "false", "none", "blocked", "debug", "info", "notice", "warn", "error", "crit", "select", "break", "last", "permanent", "redirect", "kqueue", "rtsig", "epoll", "poll", "/dev/poll"]
        },
        relevance: 0,
        illegal: "=>",
        contains: [t.HASH_COMMENT_MODE, {
          className: "string",
          contains: [t.BACKSLASH_ESCAPE, n],
          variants: [{
            begin: /"/,
            end: /"/
          }, {
            begin: /'/,
            end: /'/
          }]
        }, {
          begin: "([a-z]+):/",
          end: "\\s",
          endsWithParent: !0,
          excludeEnd: !0,
          contains: [n]
        }, {
          className: "regexp",
          contains: [t.BACKSLASH_ESCAPE, n],
          variants: [{
            begin: "\\s\\^",
            end: "\\s|\\{|;",
            returnEnd: !0
          }, {
            begin: "~\\*?\\s+",
            end: "\\s|\\{|;",
            returnEnd: !0
          }, {
            begin: "\\*(\\.[a-z\\-]+)+"
          }, {
            begin: "([a-z\\-]+\\.)+\\*"
          }]
        }, {
          className: "number",
          begin: "\\b\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}(:\\d{1,5})?\\b"
        }, {
          className: "number",
          begin: "\\b\\d+[kKmMgGdshdwy]?\\b",
          relevance: 0
        }, n]
      };
    return {
      name: "Nginx config",
      aliases: ["nginxconf"],
      contains: [t.HASH_COMMENT_MODE, {
        beginKeywords: "upstream location",
        end: /;|\{/,
        contains: i.contains,
        keywords: {
          section: "upstream location"
        }
      }, {
        className: "section",
        begin: e.concat(t.UNDERSCORE_IDENT_RE + e.lookahead(/\s+\{/)),
        relevance: 0
      }, {
        begin: e.lookahead(t.UNDERSCORE_IDENT_RE + "\\s"),
        end: ";|\\{",
        contains: [{
          className: "attribute",
          begin: t.UNDERSCORE_IDENT_RE,
          starts: i
        }],
        relevance: 0
      }],
      illegal: "[^\\s\\}\\{]"
    };
  }
  rD.exports = z$;
});
var aD = f((Fj, oD) => {
  function K$(t) {
    return {
      name: "Nim",
      keywords: {
        keyword: ["addr", "and", "as", "asm", "bind", "block", "break", "case", "cast", "const", "continue", "converter", "discard", "distinct", "div", "do", "elif", "else", "end", "enum", "except", "export", "finally", "for", "from", "func", "generic", "guarded", "if", "import", "in", "include", "interface", "is", "isnot", "iterator", "let", "macro", "method", "mixin", "mod", "nil", "not", "notin", "object", "of", "or", "out", "proc", "ptr", "raise", "ref", "return", "shared", "shl", "shr", "static", "template", "try", "tuple", "type", "using", "var", "when", "while", "with", "without", "xor", "yield"],
        literal: ["true", "false"],
        type: ["int", "int8", "int16", "int32", "int64", "uint", "uint8", "uint16", "uint32", "uint64", "float", "float32", "float64", "bool", "char", "string", "cstring", "pointer", "expr", "stmt", "void", "auto", "any", "range", "array", "openarray", "varargs", "seq", "set", "clong", "culong", "cchar", "cschar", "cshort", "cint", "csize", "clonglong", "cfloat", "cdouble", "clongdouble", "cuchar", "cushort", "cuint", "culonglong", "cstringarray", "semistatic"],
        built_in: ["stdin", "stdout", "stderr", "result"]
      },
      contains: [{
        className: "meta",
        begin: /\{\./,
        end: /\.\}/,
        relevance: 10
      }, {
        className: "string",
        begin: /[a-zA-Z]\w*"/,
        end: /"/,
        contains: [{
          begin: /""/
        }]
      }, {
        className: "string",
        begin: /([a-zA-Z]\w*)?"""/,
        end: /"""/
      }, t.QUOTE_STRING_MODE, {
        className: "type",
        begin: /\b[A-Z]\w+\b/,
        relevance: 0
      }, {
        className: "number",
        relevance: 0,
        variants: [{
          begin: /\b(0[xX][0-9a-fA-F][_0-9a-fA-F]*)('?[iIuU](8|16|32|64))?/
        }, {
          begin: /\b(0o[0-7][_0-7]*)('?[iIuUfF](8|16|32|64))?/
        }, {
          begin: /\b(0(b|B)[01][_01]*)('?[iIuUfF](8|16|32|64))?/
        }, {
          begin: /\b(\d[_\d]*)('?[iIuUfF](8|16|32|64))?/
        }]
      }, t.HASH_COMMENT_MODE]
    };
  }
  oD.exports = K$;
});
var cD = f((Uj, sD) => {
  function Q$(t) {
    let e = {
        keyword: ["rec", "with", "let", "in", "inherit", "assert", "if", "else", "then"],
        literal: ["true", "false", "or", "and", "null"],
        built_in: ["import", "abort", "baseNameOf", "dirOf", "isNull", "builtins", "map", "removeAttrs", "throw", "toString", "derivation"]
      },
      n = {
        className: "subst",
        begin: /\$\{/,
        end: /\}/,
        keywords: e
      },
      r = {
        className: "char.escape",
        begin: /''\$/
      },
      i = {
        begin: /[a-zA-Z0-9-_]+(\s*=)/,
        returnBegin: !0,
        relevance: 0,
        contains: [{
          className: "attr",
          begin: /\S+/,
          relevance: .2
        }]
      },
      o = {
        className: "string",
        contains: [r, n],
        variants: [{
          begin: "''",
          end: "''"
        }, {
          begin: '"',
          end: '"'
        }]
      },
      a = [t.NUMBER_MODE, t.HASH_COMMENT_MODE, t.C_BLOCK_COMMENT_MODE, o, i];
    return n.contains = a, {
      name: "Nix",
      aliases: ["nixos"],
      keywords: e,
      contains: a
    };
  }
  sD.exports = Q$;
});
var dD = f((Bj, lD) => {
  function X$(t) {
    return {
      name: "Node REPL",
      contains: [{
        className: "meta.prompt",
        starts: {
          end: / |$/,
          starts: {
            end: "$",
            subLanguage: "javascript"
          }
        },
        variants: [{
          begin: /^>(?=[ ]|$)/
        }, {
          begin: /^\.\.\.(?=[ ]|$)/
        }]
      }]
    };
  }
  lD.exports = X$;
});
var _D = f((qj, uD) => {
  function Z$(t) {
    let e = t.regex,
      n = ["ADMINTOOLS", "APPDATA", "CDBURN_AREA", "CMDLINE", "COMMONFILES32", "COMMONFILES64", "COMMONFILES", "COOKIES", "DESKTOP", "DOCUMENTS", "EXEDIR", "EXEFILE", "EXEPATH", "FAVORITES", "FONTS", "HISTORY", "HWNDPARENT", "INSTDIR", "INTERNET_CACHE", "LANGUAGE", "LOCALAPPDATA", "MUSIC", "NETHOOD", "OUTDIR", "PICTURES", "PLUGINSDIR", "PRINTHOOD", "PROFILE", "PROGRAMFILES32", "PROGRAMFILES64", "PROGRAMFILES", "QUICKLAUNCH", "RECENT", "RESOURCES_LOCALIZED", "RESOURCES", "SENDTO", "SMPROGRAMS", "SMSTARTUP", "STARTMENU", "SYSDIR", "TEMP", "TEMPLATES", "VIDEOS", "WINDIR"],
      r = ["ARCHIVE", "FILE_ATTRIBUTE_ARCHIVE", "FILE_ATTRIBUTE_NORMAL", "FILE_ATTRIBUTE_OFFLINE", "FILE_ATTRIBUTE_READONLY", "FILE_ATTRIBUTE_SYSTEM", "FILE_ATTRIBUTE_TEMPORARY", "HKCR", "HKCU", "HKDD", "HKEY_CLASSES_ROOT", "HKEY_CURRENT_CONFIG", "HKEY_CURRENT_USER", "HKEY_DYN_DATA", "HKEY_LOCAL_MACHINE", "HKEY_PERFORMANCE_DATA", "HKEY_USERS", "HKLM", "HKPD", "HKU", "IDABORT", "IDCANCEL", "IDIGNORE", "IDNO", "IDOK", "IDRETRY", "IDYES", "MB_ABORTRETRYIGNORE", "MB_DEFBUTTON1", "MB_DEFBUTTON2", "MB_DEFBUTTON3", "MB_DEFBUTTON4", "MB_ICONEXCLAMATION", "MB_ICONINFORMATION", "MB_ICONQUESTION", "MB_ICONSTOP", "MB_OK", "MB_OKCANCEL", "MB_RETRYCANCEL", "MB_RIGHT", "MB_RTLREADING", "MB_SETFOREGROUND", "MB_TOPMOST", "MB_USERICON", "MB_YESNO", "NORMAL", "OFFLINE", "READONLY", "SHCTX", "SHELL_CONTEXT", "SYSTEM|TEMPORARY"],
      i = ["addincludedir", "addplugindir", "appendfile", "assert", "cd", "define", "delfile", "echo", "else", "endif", "error", "execute", "finalize", "getdllversion", "gettlbversion", "if", "ifdef", "ifmacrodef", "ifmacrondef", "ifndef", "include", "insertmacro", "macro", "macroend", "makensis", "packhdr", "searchparse", "searchreplace", "system", "tempfile", "undef", "uninstfinalize", "verbose", "warning"],
      o = {
        className: "variable.constant",
        begin: e.concat(/\$/, e.either(...n))
      },
      a = {
        className: "variable",
        begin: /\$+\{[\!\w.:-]+\}/
      },
      s = {
        className: "variable",
        begin: /\$+\w[\w\.]*/,
        illegal: /\(\)\{\}/
      },
      c = {
        className: "variable",
        begin: /\$+\([\w^.:!-]+\)/
      },
      l = {
        className: "params",
        begin: e.either(...r)
      },
      d = {
        className: "keyword",
        begin: e.concat(/!/, e.either(...i))
      },
      _ = {
        className: "char.escape",
        begin: /\$(\\[nrt]|\$)/
      },
      u = {
        className: "title.function",
        begin: /\w+::\w+/
      },
      p = {
        className: "string",
        variants: [{
          begin: '"',
          end: '"'
        }, {
          begin: "'",
          end: "'"
        }, {
          begin: "`",
          end: "`"
        }],
        illegal: /\n/,
        contains: [_, o, a, s, c]
      },
      g = ["Abort", "AddBrandingImage", "AddSize", "AllowRootDirInstall", "AllowSkipFiles", "AutoCloseWindow", "BGFont", "BGGradient", "BrandingText", "BringToFront", "Call", "CallInstDLL", "Caption", "ChangeUI", "CheckBitmap", "ClearErrors", "CompletedText", "ComponentText", "CopyFiles", "CRCCheck", "CreateDirectory", "CreateFont", "CreateShortCut", "Delete", "DeleteINISec", "DeleteINIStr", "DeleteRegKey", "DeleteRegValue", "DetailPrint", "DetailsButtonText", "DirText", "DirVar", "DirVerify", "EnableWindow", "EnumRegKey", "EnumRegValue", "Exch", "Exec", "ExecShell", "ExecShellWait", "ExecWait", "ExpandEnvStrings", "File", "FileBufSize", "FileClose", "FileErrorText", "FileOpen", "FileRead", "FileReadByte", "FileReadUTF16LE", "FileReadWord", "FileWriteUTF16LE", "FileSeek", "FileWrite", "FileWriteByte", "FileWriteWord", "FindClose", "FindFirst", "FindNext", "FindWindow", "FlushINI", "GetCurInstType", "GetCurrentAddress", "GetDlgItem", "GetDLLVersion", "GetDLLVersionLocal", "GetErrorLevel", "GetFileTime", "GetFileTimeLocal", "GetFullPathName", "GetFunctionAddress", "GetInstDirError", "GetKnownFolderPath", "GetLabelAddress", "GetTempFileName", "GetWinVer", "Goto", "HideWindow", "Icon", "IfAbort", "IfErrors", "IfFileExists", "IfRebootFlag", "IfRtlLanguage", "IfShellVarContextAll", "IfSilent", "InitPluginsDir", "InstallButtonText", "InstallColors", "InstallDir", "InstallDirRegKey", "InstProgressFlags", "InstType", "InstTypeGetText", "InstTypeSetText", "Int64Cmp", "Int64CmpU", "Int64Fmt", "IntCmp", "IntCmpU", "IntFmt", "IntOp", "IntPtrCmp", "IntPtrCmpU", "IntPtrOp", "IsWindow", "LangString", "LicenseBkColor", "LicenseData", "LicenseForceSelection", "LicenseLangString", "LicenseText", "LoadAndSetImage", "LoadLanguageFile", "LockWindow", "LogSet", "LogText", "ManifestDPIAware", "ManifestLongPathAware", "ManifestMaxVersionTested", "ManifestSupportedOS", "MessageBox", "MiscButtonText", "Name|0", "Nop", "OutFile", "Page", "PageCallbacks", "PEAddResource", "PEDllCharacteristics", "PERemoveResource", "PESubsysVer", "Pop", "Push", "Quit", "ReadEnvStr", "ReadINIStr", "ReadRegDWORD", "ReadRegStr", "Reboot", "RegDLL", "Rename", "RequestExecutionLevel", "ReserveFile", "Return", "RMDir", "SearchPath", "SectionGetFlags", "SectionGetInstTypes", "SectionGetSize", "SectionGetText", "SectionIn", "SectionSetFlags", "SectionSetInstTypes", "SectionSetSize", "SectionSetText", "SendMessage", "SetAutoClose", "SetBrandingImage", "SetCompress", "SetCompressor", "SetCompressorDictSize", "SetCtlColors", "SetCurInstType", "SetDatablockOptimize", "SetDateSave", "SetDetailsPrint", "SetDetailsView", "SetErrorLevel", "SetErrors", "SetFileAttributes", "SetFont", "SetOutPath", "SetOverwrite", "SetRebootFlag", "SetRegView", "SetShellVarContext", "SetSilent", "ShowInstDetails", "ShowUninstDetails", "ShowWindow", "SilentInstall", "SilentUnInstall", "Sleep", "SpaceTexts", "StrCmp", "StrCmpS", "StrCpy", "StrLen", "SubCaption", "Unicode", "UninstallButtonText", "UninstallCaption", "UninstallIcon", "UninstallSubCaption", "UninstallText", "UninstPage", "UnRegDLL", "Var", "VIAddVersionKey", "VIFileVersion", "VIProductVersion", "WindowIcon", "WriteINIStr", "WriteRegBin", "WriteRegDWORD", "WriteRegExpandStr", "WriteRegMultiStr", "WriteRegNone", "WriteRegStr", "WriteUninstaller", "XPStyle"],
      S = ["admin", "all", "auto", "both", "bottom", "bzip2", "colored", "components", "current", "custom", "directory", "false", "force", "hide", "highest", "ifdiff", "ifnewer", "instfiles", "lastused", "leave", "left", "license", "listonly", "lzma", "nevershow", "none", "normal", "notset", "off", "on", "open", "print", "right", "show", "silent", "silentlog", "smooth", "textonly", "top", "true", "try", "un.components", "un.custom", "un.directory", "un.instfiles", "un.license", "uninstConfirm", "user", "Win10", "Win7", "Win8", "WinVista", "zlib"],
      T = {
        match: [/Function/, /\s+/, e.concat(/(\.)?/, t.IDENT_RE)],
        scope: {
          1: "keyword",
          3: "title.function"
        }
      },
      v = {
        match: [/Var/, /\s+/, /(?:\/GLOBAL\s+)?/, /[A-Za-z][\w.]*/],
        scope: {
          1: "keyword",
          3: "params",
          4: "variable"
        }
      };
    return {
      name: "NSIS",
      case_insensitive: !0,
      keywords: {
        keyword: g,
        literal: S
      },
      contains: [t.HASH_COMMENT_MODE, t.C_BLOCK_COMMENT_MODE, t.COMMENT(";", "$", {
        relevance: 0
      }), v, T, {
        beginKeywords: "Function PageEx Section SectionGroup FunctionEnd SectionEnd"
      }, p, d, a, s, c, l, u, t.NUMBER_MODE]
    };
  }
  uD.exports = Z$;
});
var mD = f((Gj, pD) => {
  function j$(t) {
    let e = {
        className: "built_in",
        begin: "\\b(AV|CA|CF|CG|CI|CL|CM|CN|CT|MK|MP|MTK|MTL|NS|SCN|SK|UI|WK|XC)\\w+"
      },
      n = /[a-zA-Z@][a-zA-Z0-9_]*/,
      s = {
        "variable.language": ["this", "super"],
        $pattern: n,
        keyword: ["while", "export", "sizeof", "typedef", "const", "struct", "for", "union", "volatile", "static", "mutable", "if", "do", "return", "goto", "enum", "else", "break", "extern", "asm", "case", "default", "register", "explicit", "typename", "switch", "continue", "inline", "readonly", "assign", "readwrite", "self", "@synchronized", "id", "typeof", "nonatomic", "IBOutlet", "IBAction", "strong", "weak", "copy", "in", "out", "inout", "bycopy", "byref", "oneway", "__strong", "__weak", "__block", "__autoreleasing", "@private", "@protected", "@public", "@try", "@property", "@end", "@throw", "@catch", "@finally", "@autoreleasepool", "@synthesize", "@dynamic", "@selector", "@optional", "@required", "@encode", "@package", "@import", "@defs", "@compatibility_alias", "__bridge", "__bridge_transfer", "__bridge_retained", "__bridge_retain", "__covariant", "__contravariant", "__kindof", "_Nonnull", "_Nullable", "_Null_unspecified", "__FUNCTION__", "__PRETTY_FUNCTION__", "__attribute__", "getter", "setter", "retain", "unsafe_unretained", "nonnull", "nullable", "null_unspecified", "null_resettable", "class", "instancetype", "NS_DESIGNATED_INITIALIZER", "NS_UNAVAILABLE", "NS_REQUIRES_SUPER", "NS_RETURNS_INNER_POINTER", "NS_INLINE", "NS_AVAILABLE", "NS_DEPRECATED", "NS_ENUM", "NS_OPTIONS", "NS_SWIFT_UNAVAILABLE", "NS_ASSUME_NONNULL_BEGIN", "NS_ASSUME_NONNULL_END", "NS_REFINED_FOR_SWIFT", "NS_SWIFT_NAME", "NS_SWIFT_NOTHROW", "NS_DURING", "NS_HANDLER", "NS_ENDHANDLER", "NS_VALUERETURN", "NS_VOIDRETURN"],
        literal: ["false", "true", "FALSE", "TRUE", "nil", "YES", "NO", "NULL"],
        built_in: ["dispatch_once_t", "dispatch_queue_t", "dispatch_sync", "dispatch_async", "dispatch_once"],
        type: ["int", "float", "char", "unsigned", "signed", "short", "long", "double", "wchar_t", "unichar", "void", "bool", "BOOL", "id|0", "_Bool"]
      },
      c = {
        $pattern: n,
        keyword: ["@interface", "@class", "@protocol", "@implementation"]
      };
    return {
      name: "Objective-C",
      aliases: ["mm", "objc", "obj-c", "obj-c++", "objective-c++"],
      keywords: s,
      illegal: "</",
      contains: [e, t.C_LINE_COMMENT_MODE, t.C_BLOCK_COMMENT_MODE, t.C_NUMBER_MODE, t.QUOTE_STRING_MODE, t.APOS_STRING_MODE, {
        className: "string",
        variants: [{
          begin: '@"',
          end: '"',
          illegal: "\\n",
          contains: [t.BACKSLASH_ESCAPE]
        }]
      }, {
        className: "meta",
        begin: /#\s*[a-z]+\b/,
        end: /$/,
        keywords: {
          keyword: "if else elif endif define undef warning error line pragma ifdef ifndef include"
        },
        contains: [{
          begin: /\\\n/,
          relevance: 0
        }, t.inherit(t.QUOTE_STRING_MODE, {
          className: "string"
        }), {
          className: "string",
          begin: /<.*?>/,
          end: /$/,
          illegal: "\\n"
        }, t.C_LINE_COMMENT_MODE, t.C_BLOCK_COMMENT_MODE]
      }, {
        className: "class",
        begin: "(" + c.keyword.join("|") + ")\\b",
        end: /(\{|$)/,
        excludeEnd: !0,
        keywords: c,
        contains: [t.UNDERSCORE_TITLE_MODE]
      }, {
        begin: "\\." + t.UNDERSCORE_IDENT_RE,
        relevance: 0
      }]
    };
  }
  pD.exports = j$;
});
var fD = f((Yj, gD) => {
  function J$(t) {
    return {
      name: "OCaml",
      aliases: ["ml"],
      keywords: {
        $pattern: "[a-z_]\\w*!?",
        keyword: "and as assert asr begin class constraint do done downto else end exception external for fun function functor if in include inherit! inherit initializer land lazy let lor lsl lsr lxor match method!|10 method mod module mutable new object of open! open or private rec sig struct then to try type val! val virtual when while with parser value",
        built_in: "array bool bytes char exn|5 float int int32 int64 list lazy_t|5 nativeint|5 string unit in_channel out_channel ref",
        literal: "true false"
      },
      illegal: /\/\/|>>/,
      contains: [{
        className: "literal",
        begin: "\\[(\\|\\|)?\\]|\\(\\)",
        relevance: 0
      }, t.COMMENT("\\(\\*", "\\*\\)", {
        contains: ["self"]
      }), {
        className: "symbol",
        begin: "'[A-Za-z_](?!')[\\w']*"
      }, {
        className: "type",
        begin: "`[A-Z][\\w']*"
      }, {
        className: "type",
        begin: "\\b[A-Z][\\w']*",
        relevance: 0
      }, {
        begin: "[a-z_]\\w*'[\\w']*",
        relevance: 0
      }, t.inherit(t.APOS_STRING_MODE, {
        className: "string",
        relevance: 0
      }), t.inherit(t.QUOTE_STRING_MODE, {
        illegal: null
      }), {
        className: "number",
        begin: "\\b(0[xX][a-fA-F0-9_]+[Lln]?|0[oO][0-7_]+[Lln]?|0[bB][01_]+[Lln]?|[0-9][0-9_]*([Lln]|(\\.[0-9_]*)?([eE][-+]?[0-9_]+)?)?)",
        relevance: 0
      }, {
        begin: /->/
      }]
    };
  }
  gD.exports = J$;
});
var SD = f((Hj, ED) => {
  function eW(t) {
    let e = {
        className: "keyword",
        begin: "\\$(f[asn]|t|vp[rtd]|children)"
      },
      n = {
        className: "literal",
        begin: "false|true|PI|undef"
      },
      r = {
        className: "number",
        begin: "\\b\\d+(\\.\\d+)?(e-?\\d+)?",
        relevance: 0
      },
      i = t.inherit(t.QUOTE_STRING_MODE, {
        illegal: null
      }),
      o = {
        className: "meta",
        keywords: {
          keyword: "include use"
        },
        begin: "include|use <",
        end: ">"
      },
      a = {
        className: "params",
        begin: "\\(",
        end: "\\)",
        contains: ["self", r, i, e, n]
      },
      s = {
        begin: "[*!#%]",
        relevance: 0
      },
      c = {
        className: "function",
        beginKeywords: "module function",
        end: /=|\{/,
        contains: [a, t.UNDERSCORE_TITLE_MODE]
      };
    return {
      name: "OpenSCAD",
      aliases: ["scad"],
      keywords: {
        keyword: "function module include use for intersection_for if else \\%",
        literal: "false true PI undef",
        built_in: "circle square polygon text sphere cube cylinder polyhedron translate rotate scale resize mirror multmatrix color offset hull minkowski union difference intersection abs sign sin cos tan acos asin atan atan2 floor round ceil ln log pow sqrt exp rands min max concat lookup str chr search version version_num norm cross parent_module echo import import_dxf dxf_linear_extrude linear_extrude rotate_extrude surface projection render children dxf_cross dxf_dim let assign"
      },
      contains: [t.C_LINE_COMMENT_MODE, t.C_BLOCK_COMMENT_MODE, r, o, i, e, s, c]
    };
  }
  ED.exports = eW;
});
var TD = f((Vj, hD) => {
  function tW(t) {
    let e = {
        $pattern: /\.?\w+/,
        keyword: "abstract add and array as asc aspect assembly async begin break block by case class concat const copy constructor continue create default delegate desc distinct div do downto dynamic each else empty end ensure enum equals event except exit extension external false final finalize finalizer finally flags for forward from function future global group has if implementation implements implies in index inherited inline interface into invariants is iterator join locked locking loop matching method mod module namespace nested new nil not notify nullable of old on operator or order out override parallel params partial pinned private procedure property protected public queryable raise read readonly record reintroduce remove repeat require result reverse sealed select self sequence set shl shr skip static step soft take then to true try tuple type union unit unsafe until uses using var virtual raises volatile where while with write xor yield await mapped deprecated stdcall cdecl pascal register safecall overload library platform reference packed strict published autoreleasepool selector strong weak unretained"
      },
      n = t.COMMENT(/\{/, /\}/, {
        relevance: 0
      }),
      r = t.COMMENT("\\(\\*", "\\*\\)", {
        relevance: 10
      }),
      i = {
        className: "string",
        begin: "'",
        end: "'",
        contains: [{
          begin: "''"
        }]
      },
      o = {
        className: "string",
        begin: "(#\\d+)+"
      },
      a = {
        beginKeywords: "function constructor destructor procedure method",
        end: "[:;]",
        keywords: "function constructor|10 destructor|10 procedure|10 method|10",
        contains: [t.inherit(t.TITLE_MODE, {
          scope: "title.function"
        }), {
          className: "params",
          begin: "\\(",
          end: "\\)",
          keywords: e,
          contains: [i, o]
        }, n, r]
      },
      s = {
        scope: "punctuation",
        match: /;/,
        relevance: 0
      };
    return {
      name: "Oxygene",
      case_insensitive: !0,
      keywords: e,
      illegal: '("|\\$[G-Zg-z]|\\/\\*|</|=>|->)',
      contains: [n, r, t.C_LINE_COMMENT_MODE, i, o, t.NUMBER_MODE, a, s]
    };
  }
  hD.exports = tW;
});
var CD = f(($j, bD) => {
  function nW(t) {
    let e = t.COMMENT(/\{/, /\}/, {
      contains: ["self"]
    });
    return {
      name: "Parser3",
      subLanguage: "xml",
      relevance: 0,
      contains: [t.COMMENT("^#", "$"), t.COMMENT(/\^rem\{/, /\}/, {
        relevance: 10,
        contains: [e]
      }), {
        className: "meta",
        begin: "^@(?:BASE|USE|CLASS|OPTIONS)$",
        relevance: 10
      }, {
        className: "title",
        begin: "@[\\w\\-]+\\[[\\w^;\\-]*\\](?:\\[[\\w^;\\-]*\\])?(?:.*)$"
      }, {
        className: "variable",
        begin: /\$\{?[\w\-.:]+\}?/
      }, {
        className: "keyword",
        begin: /\^[\w\-.:]+/
      }, {
        className: "number",
        begin: "\\^#[0-9a-fA-F]+"
      }, t.C_NUMBER_MODE]
    };
  }
  bD.exports = nW;
});
var RD = f((Wj, vD) => {
  function rW(t) {
    let e = {
        className: "variable",
        begin: /\$[\w\d#@][\w\d_]*/,
        relevance: 0
      },
      n = {
        className: "variable",
        begin: /<(?!\/)/,
        end: />/
      };
    return {
      name: "Packet Filter config",
      aliases: ["pf.conf"],
      keywords: {
        $pattern: /[a-z0-9_<>-]+/,
        built_in: "block match pass load anchor|5 antispoof|10 set table",
        keyword: "in out log quick on rdomain inet inet6 proto from port os to route allow-opts divert-packet divert-reply divert-to flags group icmp-type icmp6-type label once probability recieved-on rtable prio queue tos tag tagged user keep fragment for os drop af-to|10 binat-to|10 nat-to|10 rdr-to|10 bitmask least-stats random round-robin source-hash static-port dup-to reply-to route-to parent bandwidth default min max qlimit block-policy debug fingerprints hostid limit loginterface optimization reassemble ruleset-optimization basic none profile skip state-defaults state-policy timeout const counters persist no modulate synproxy state|5 floating if-bound no-sync pflow|10 sloppy source-track global rule max-src-nodes max-src-states max-src-conn max-src-conn-rate overload flush scrub|5 max-mss min-ttl no-df|10 random-id",
        literal: "all any no-route self urpf-failed egress|5 unknown"
      },
      contains: [t.HASH_COMMENT_MODE, t.NUMBER_MODE, t.QUOTE_STRING_MODE, e, n]
    };
  }
  vD.exports = rW;
});