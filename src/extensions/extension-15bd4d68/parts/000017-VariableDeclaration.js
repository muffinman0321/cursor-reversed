var bc = f(dn => {
  "use strict";

  var JB = dn && dn.__createBinding || (Object.create ? (function (t, e, n, r) {
      r === void 0 && (r = n);
      var i = Object.getOwnPropertyDescriptor(e, n);
      (!i || ("get" in i ? !e.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return e[n];
        }
      }), Object.defineProperty(t, r, i);
    }) : (function (t, e, n, r) {
      r === void 0 && (r = n), t[r] = e[n];
    })),
    HT = dn && dn.__exportStar || function (t, e) {
      for (var n in t) n !== "default" && !Object.prototype.hasOwnProperty.call(e, n) && JB(e, t, n);
    };
  Object.defineProperty(dn, "__esModule", {
    value: !0
  });
  dn.SettingMonitor = dn.LanguageClient = dn.TransportKind = void 0;
  var yr = require("child_process"),
    ag = require("fs"),
    sg = require("path"),
    Ur = require("vscode"),
    mt = An(),
    GT = Wm(),
    eq = zh(),
    Tt = zm(),
    tq = sT(),
    nq = UT();
  HT(zm(), dn);
  HT(qT(), dn);
  var YT = "^1.67.0",
    yt;
  (function (t) {
    t[t.stdio = 0] = "stdio", t[t.ipc = 1] = "ipc", t[t.pipe = 2] = "pipe", t[t.socket = 3] = "socket";
  })(yt = dn.TransportKind || (dn.TransportKind = {}));
  var Fr;
  (function (t) {
    function e(n) {
      let r = n;
      return r && r.kind === yt.socket && mt.number(r.port);
    }
    t.isSocket = e;
  })(Fr || (Fr = {}));
  var cg;
  (function (t) {
    function e(n) {
      return mt.string(n.command);
    }
    t.is = e;
  })(cg || (cg = {}));
  var lg;
  (function (t) {
    function e(n) {
      return mt.string(n.module);
    }
    t.is = e;
  })(lg || (lg = {}));
  var dg;
  (function (t) {
    function e(n) {
      let r = n;
      return r && r.writer !== void 0 && r.reader !== void 0;
    }
    t.is = e;
  })(dg || (dg = {}));
  var ug;
  (function (t) {
    function e(n) {
      let r = n;
      return r && r.process !== void 0 && typeof r.detached == "boolean";
    }
    t.is = e;
  })(ug || (ug = {}));
  var _g = class extends GT.BaseLanguageClient {
    constructor(e, n, r, i, o) {
      let a, s, c, l, d;
      mt.string(n) ? (a = e, s = n, c = r, l = i, d = !!o) : (a = e.toLowerCase(), s = e, c = n, l = r, d = i), d === void 0 && (d = !1), super(a, s, l), this._serverOptions = c, this._forceDebug = d, this._isInDebugMode = d;
      try {
        this.checkVersion();
      } catch (_) {
        throw mt.string(_.message) && this.outputChannel.appendLine(_.message), _;
      }
    }
    checkVersion() {
      let e = tq(Ur.version);
      if (!e) throw new Error(`No valid VS Code version detected. Version string is: ${Ur.version}`);
      if (e.prerelease && e.prerelease.length > 0 && (e.prerelease = []), !nq(e, YT)) throw new Error(`The language client requires VS Code version ${YT} but received version ${Ur.version}`);
    }
    get isInDebugMode() {
      return this._isInDebugMode;
    }
    async restart() {
      await this.stop(), this.isInDebugMode ? (await new Promise(e => setTimeout(e, 1e3)), await this.start()) : await this.start();
    }
    stop(e = 2e3) {
      return super.stop(e).finally(() => {
        if (this._serverProcess) {
          let n = this._serverProcess;
          this._serverProcess = void 0, (this._isDetached === void 0 || !this._isDetached) && this.checkProcessDied(n), this._isDetached = void 0;
        }
      });
    }
    checkProcessDied(e) {
      !e || e.pid === void 0 || setTimeout(() => {
        try {
          e.pid !== void 0 && (process.kill(e.pid, 0), (0, eq.terminate)(e));
        } catch {}
      }, 2e3);
    }
    handleConnectionClosed() {
      return this._serverProcess = void 0, super.handleConnectionClosed();
    }
    fillInitializeParams(e) {
      super.fillInitializeParams(e), e.processId === null && (e.processId = process.pid);
    }
    createMessageTransports(e) {
      function n(d, _) {
        if (!d && !_) return;
        let u = Object.create(null);
        return Object.keys(process.env).forEach(p => u[p] = process.env[p]), _ && (u.ELECTRON_RUN_AS_NODE = "1", u.ELECTRON_NO_ASAR = "1"), d && Object.keys(d).forEach(p => u[p] = d[p]), u;
      }
      let r = ["--debug=", "--debug-brk=", "--inspect=", "--inspect-brk="],
        i = ["--debug", "--debug-brk", "--inspect", "--inspect-brk"];
      function o() {
        let d = process.execArgv;
        return d ? d.some(_ => r.some(u => _.startsWith(u)) || i.some(u => _ === u)) : !1;
      }
      function a(d) {
        if (d.stdin === null || d.stdout === null || d.stderr === null) throw new Error("Process created without stdio streams");
      }
      let s = this._serverOptions;
      if (mt.func(s)) return s().then(d => {
        if (GT.MessageTransports.is(d)) return this._isDetached = !!d.detached, d;
        if (dg.is(d)) return this._isDetached = !!d.detached, {
          reader: new Tt.StreamMessageReader(d.reader),
          writer: new Tt.StreamMessageWriter(d.writer)
        };
        {
          let _;
          return ug.is(d) ? (_ = d.process, this._isDetached = d.detached) : (_ = d, this._isDetached = !1), _.stderr.on("data", u => this.outputChannel.append(mt.string(u) ? u : u.toString(e))), {
            reader: new Tt.StreamMessageReader(_.stdout),
            writer: new Tt.StreamMessageWriter(_.stdin)
          };
        }
      });
      let c,
        l = s;
      return l.run || l.debug ? this._forceDebug || o() ? (c = l.debug, this._isInDebugMode = !0) : (c = l.run, this._isInDebugMode = !1) : c = s, this._getServerWorkingDir(c.options).then(d => {
        if (lg.is(c) && c.module) {
          let _ = c,
            u = _.transport || yt.stdio;
          if (_.runtime) {
            let p = [],
              g = _.options ?? Object.create(null);
            g.execArgv && g.execArgv.forEach(v => p.push(v)), p.push(_.module), _.args && _.args.forEach(v => p.push(v));
            let S = Object.create(null);
            S.cwd = d, S.env = n(g.env, !1);
            let T = this._getRuntimePath(_.runtime, d),
              N;
            if (u === yt.ipc ? (S.stdio = [null, null, null, "ipc"], p.push("--node-ipc")) : u === yt.stdio ? p.push("--stdio") : u === yt.pipe ? (N = (0, Tt.generateRandomPipeName)(), p.push(`--pipe=${N}`)) : Fr.isSocket(u) && p.push(`--socket=${u.port}`), p.push(`--clientProcessId=${process.pid.toString()}`), u === yt.ipc || u === yt.stdio) {
              let v = yr.spawn(T, p, S);
              return !v || !v.pid ? Wi(v, `Launching server using runtime ${T} failed.`) : (this._serverProcess = v, v.stderr.on("data", y => this.outputChannel.append(mt.string(y) ? y : y.toString(e))), u === yt.ipc ? (v.stdout.on("data", y => this.outputChannel.append(mt.string(y) ? y : y.toString(e))), Promise.resolve({
                reader: new Tt.IPCMessageReader(v),
                writer: new Tt.IPCMessageWriter(v)
              })) : Promise.resolve({
                reader: new Tt.StreamMessageReader(v.stdout),
                writer: new Tt.StreamMessageWriter(v.stdin)
              }));
            } else {
              if (u === yt.pipe) return (0, Tt.createClientPipeTransport)(N).then(v => {
                let y = yr.spawn(T, p, S);
                return !y || !y.pid ? Wi(y, `Launching server using runtime ${T} failed.`) : (this._serverProcess = y, y.stderr.on("data", A => this.outputChannel.append(mt.string(A) ? A : A.toString(e))), y.stdout.on("data", A => this.outputChannel.append(mt.string(A) ? A : A.toString(e))), v.onConnected().then(A => ({
                  reader: A[0],
                  writer: A[1]
                })));
              });
              if (Fr.isSocket(u)) return (0, Tt.createClientSocketTransport)(u.port).then(v => {
                let y = yr.spawn(T, p, S);
                return !y || !y.pid ? Wi(y, `Launching server using runtime ${T} failed.`) : (this._serverProcess = y, y.stderr.on("data", A => this.outputChannel.append(mt.string(A) ? A : A.toString(e))), y.stdout.on("data", A => this.outputChannel.append(mt.string(A) ? A : A.toString(e))), v.onConnected().then(A => ({
                  reader: A[0],
                  writer: A[1]
                })));
              });
            }
          } else {
            let p;
            return new Promise((g, S) => {
              let T = (_.args && _.args.slice()) ?? [];
              u === yt.ipc ? T.push("--node-ipc") : u === yt.stdio ? T.push("--stdio") : u === yt.pipe ? (p = (0, Tt.generateRandomPipeName)(), T.push(`--pipe=${p}`)) : Fr.isSocket(u) && T.push(`--socket=${u.port}`), T.push(`--clientProcessId=${process.pid.toString()}`);
              let N = _.options ?? Object.create(null);
              if (N.env = n(N.env, !0), N.execArgv = N.execArgv || [], N.cwd = d, N.silent = !0, u === yt.ipc || u === yt.stdio) {
                let v = yr.fork(_.module, T || [], N);
                a(v), this._serverProcess = v, v.stderr.on("data", y => this.outputChannel.append(mt.string(y) ? y : y.toString(e))), u === yt.ipc ? (v.stdout.on("data", y => this.outputChannel.append(mt.string(y) ? y : y.toString(e))), g({
                  reader: new Tt.IPCMessageReader(this._serverProcess),
                  writer: new Tt.IPCMessageWriter(this._serverProcess)
                })) : g({
                  reader: new Tt.StreamMessageReader(v.stdout),
                  writer: new Tt.StreamMessageWriter(v.stdin)
                });
              } else u === yt.pipe ? (0, Tt.createClientPipeTransport)(p).then(v => {
                let y = yr.fork(_.module, T || [], N);
                a(y), this._serverProcess = y, y.stderr.on("data", A => this.outputChannel.append(mt.string(A) ? A : A.toString(e))), y.stdout.on("data", A => this.outputChannel.append(mt.string(A) ? A : A.toString(e))), v.onConnected().then(A => {
                  g({
                    reader: A[0],
                    writer: A[1]
                  });
                }, S);
              }, S) : Fr.isSocket(u) && (0, Tt.createClientSocketTransport)(u.port).then(v => {
                let y = yr.fork(_.module, T || [], N);
                a(y), this._serverProcess = y, y.stderr.on("data", A => this.outputChannel.append(mt.string(A) ? A : A.toString(e))), y.stdout.on("data", A => this.outputChannel.append(mt.string(A) ? A : A.toString(e))), v.onConnected().then(A => {
                  g({
                    reader: A[0],
                    writer: A[1]
                  });
                }, S);
              }, S);
            });
          }
        } else if (cg.is(c) && c.command) {
          let _ = c,
            u = c.args !== void 0 ? c.args.slice(0) : [],
            p,
            g = c.transport;
          if (g === yt.stdio) u.push("--stdio");else if (g === yt.pipe) p = (0, Tt.generateRandomPipeName)(), u.push(`--pipe=${p}`);else if (Fr.isSocket(g)) u.push(`--socket=${g.port}`);else if (g === yt.ipc) throw new Error("Transport kind ipc is not support for command executable");
          let S = Object.assign({}, _.options);
          if (S.cwd = S.cwd || d, g === void 0 || g === yt.stdio) {
            let T = yr.spawn(_.command, u, S);
            return !T || !T.pid ? Wi(T, `Launching server using command ${_.command} failed.`) : (T.stderr.on("data", N => this.outputChannel.append(mt.string(N) ? N : N.toString(e))), this._serverProcess = T, this._isDetached = !!S.detached, Promise.resolve({
              reader: new Tt.StreamMessageReader(T.stdout),
              writer: new Tt.StreamMessageWriter(T.stdin)
            }));
          } else {
            if (g === yt.pipe) return (0, Tt.createClientPipeTransport)(p).then(T => {
              let N = yr.spawn(_.command, u, S);
              return !N || !N.pid ? Wi(N, `Launching server using command ${_.command} failed.`) : (this._serverProcess = N, this._isDetached = !!S.detached, N.stderr.on("data", v => this.outputChannel.append(mt.string(v) ? v : v.toString(e))), N.stdout.on("data", v => this.outputChannel.append(mt.string(v) ? v : v.toString(e))), T.onConnected().then(v => ({
                reader: v[0],
                writer: v[1]
              })));
            });
            if (Fr.isSocket(g)) return (0, Tt.createClientSocketTransport)(g.port).then(T => {
              let N = yr.spawn(_.command, u, S);
              return !N || !N.pid ? Wi(N, `Launching server using command ${_.command} failed.`) : (this._serverProcess = N, this._isDetached = !!S.detached, N.stderr.on("data", v => this.outputChannel.append(mt.string(v) ? v : v.toString(e))), N.stdout.on("data", v => this.outputChannel.append(mt.string(v) ? v : v.toString(e))), T.onConnected().then(v => ({
                reader: v[0],
                writer: v[1]
              })));
            });
          }
        }
        return Promise.reject(new Error("Unsupported server configuration " + JSON.stringify(s, null, 4)));
      });
    }
    _getRuntimePath(e, n) {
      if (sg.isAbsolute(e)) return e;
      let r = this._mainGetRootPath();
      if (r !== void 0) {
        let i = sg.join(r, e);
        if (ag.existsSync(i)) return i;
      }
      if (n !== void 0) {
        let i = sg.join(n, e);
        if (ag.existsSync(i)) return i;
      }
      return e;
    }
    _mainGetRootPath() {
      let e = Ur.workspace.workspaceFolders;
      if (!e || e.length === 0) return;
      let n = e[0];
      if (n.uri.scheme === "file") return n.uri.fsPath;
    }
    _getServerWorkingDir(e) {
      let n = e && e.cwd;
      return n || (n = this.clientOptions.workspaceFolder ? this.clientOptions.workspaceFolder.uri.fsPath : this._mainGetRootPath()), n ? new Promise(r => {
        ag.lstat(n, (i, o) => {
          r(!i && o.isDirectory() ? n : void 0);
        });
      }) : Promise.resolve(void 0);
    }
  };
  dn.LanguageClient = _g;
  var pg = class {
    constructor(e, n) {
      this._client = e, this._setting = n, this._listeners = [];
    }
    start() {
      return Ur.workspace.onDidChangeConfiguration(this.onDidChangeConfiguration, this, this._listeners), this.onDidChangeConfiguration(), new Ur.Disposable(() => {
        this._client.needsStop() && this._client.stop();
      });
    }
    onDidChangeConfiguration() {
      let e = this._setting.indexOf("."),
        n = e >= 0 ? this._setting.substr(0, e) : this._setting,
        r = e >= 0 ? this._setting.substr(e + 1) : void 0,
        i = r ? Ur.workspace.getConfiguration(n).get(r, !1) : Ur.workspace.getConfiguration(n);
      i && this._client.needsStart() ? this._client.start().catch(o => this._client.error("Start failed after configuration change", o, "force")) : !i && this._client.needsStop() && this._client.stop().catch(o => this._client.error("Stop failed after configuration change", o, "force"));
    }
  };
  dn.SettingMonitor = pg;
  function Wi(t, e) {
    return t === null ? Promise.reject(e) : new Promise((n, r) => {
      t.on("error", i => {
        r(`${e} ${i}`);
      }), setImmediate(() => r(e));
    });
  }
});
var $T = f((SQ, VT) => {
  "use strict";

  VT.exports = bc();
});
var ha = f((q3, Ab) => {
  "use strict";

  var Sq = require("path"),
    dr = "\\\\/",
    yb = `[^${dr}]`,
    hq = 0,
    Nr = "\\.",
    Tq = "\\+",
    bq = "\\?",
    Jc = "\\/",
    Cq = "(?=.)",
    Ob = "[^/]",
    Tg = `(?:${Jc}|$)`,
    Nb = `(?:^|${Jc})`,
    bg = `${Nr}{1,2}${Tg}`,
    vq = `(?!${Nr})`,
    Rq = `(?!${Nb}${bg})`,
    yq = `(?!${Nr}{0,1}${Tg})`,
    Oq = `(?!${bg})`,
    Nq = `[^.${Jc}]`,
    Iq = `${Ob}*?`,
    Ib = {
      DOT_LITERAL: Nr,
      PLUS_LITERAL: Tq,
      QMARK_LITERAL: bq,
      SLASH_LITERAL: Jc,
      ONE_CHAR: Cq,
      QMARK: Ob,
      END_ANCHOR: Tg,
      DOTS_SLASH: bg,
      NO_DOT: vq,
      NO_DOTS: Rq,
      NO_DOT_SLASH: yq,
      NO_DOTS_SLASH: Oq,
      QMARK_NO_DOT: Nq,
      STAR: Iq,
      START_ANCHOR: Nb
    },
    Aq = {
      ...Ib,
      SLASH_LITERAL: `[${dr}]`,
      QMARK: yb,
      STAR: `${yb}*?`,
      DOTS_SLASH: `${Nr}{1,2}(?:[${dr}]|$)`,
      NO_DOT: `(?!${Nr})`,
      NO_DOTS: `(?!(?:^|[${dr}])${Nr}{1,2}(?:[${dr}]|$))`,
      NO_DOT_SLASH: `(?!${Nr}{0,1}(?:[${dr}]|$))`,
      NO_DOTS_SLASH: `(?!${Nr}{1,2}(?:[${dr}]|$))`,
      QMARK_NO_DOT: `[^.${dr}]`,
      START_ANCHOR: `(?:^|[${dr}])`,
      END_ANCHOR: `(?:[${dr}]|$)`
    },
    Dq = {
      __proto__: null,
      alnum: "a-zA-Z0-9",
      alpha: "a-zA-Z",
      ascii: "\\x00-\\x7F",
      blank: " \\t",
      cntrl: "\\x00-\\x1F\\x7F",
      digit: "0-9",
      graph: "\\x21-\\x7E",
      lower: "a-z",
      print: "\\x20-\\x7E ",
      punct: "\\-!\"#$%&'()\\*+,./:;<=>?@[\\]^_`{|}~",
      space: " \\t\\r\\n\\v\\f",
      upper: "A-Z",
      word: "A-Za-z0-9_",
      xdigit: "A-Fa-f0-9"
    };
  Ab.exports = {
    DEFAULT_MAX_EXTGLOB_RECURSION: hq,
    MAX_LENGTH: 1024 * 64,
    POSIX_REGEX_SOURCE: Dq,
    REGEX_BACKSLASH: /\\(?![*+?^${}(|)[\]])/g,
    REGEX_NON_SPECIAL_CHARS: /^[^@![\].,$*+?^{}()|\\/]+/,
    REGEX_SPECIAL_CHARS: /[-*+?.^${}(|)[\]]/,
    REGEX_SPECIAL_CHARS_BACKREF: /(\\?)((\W)(\3*))/g,
    REGEX_SPECIAL_CHARS_GLOBAL: /([-*+?.^${}(|)[\]])/g,
    REGEX_REMOVE_BACKSLASH: /(?:\[.*?[^\\]\]|\\(?=.))/g,
    REPLACEMENTS: {
      __proto__: null,
      "***": "*",
      "**/**": "**",
      "**/**/**": "**"
    },
    CHAR_0: 48,
    CHAR_9: 57,
    CHAR_UPPERCASE_A: 65,
    CHAR_LOWERCASE_A: 97,
    CHAR_UPPERCASE_Z: 90,
    CHAR_LOWERCASE_Z: 122,
    CHAR_LEFT_PARENTHESES: 40,
    CHAR_RIGHT_PARENTHESES: 41,
    CHAR_ASTERISK: 42,
    CHAR_AMPERSAND: 38,
    CHAR_AT: 64,
    CHAR_BACKWARD_SLASH: 92,
    CHAR_CARRIAGE_RETURN: 13,
    CHAR_CIRCUMFLEX_ACCENT: 94,
    CHAR_COLON: 58,
    CHAR_COMMA: 44,
    CHAR_DOT: 46,
    CHAR_DOUBLE_QUOTE: 34,
    CHAR_EQUAL: 61,
    CHAR_EXCLAMATION_MARK: 33,
    CHAR_FORM_FEED: 12,
    CHAR_FORWARD_SLASH: 47,
    CHAR_GRAVE_ACCENT: 96,
    CHAR_HASH: 35,
    CHAR_HYPHEN_MINUS: 45,
    CHAR_LEFT_ANGLE_BRACKET: 60,
    CHAR_LEFT_CURLY_BRACE: 123,
    CHAR_LEFT_SQUARE_BRACKET: 91,
    CHAR_LINE_FEED: 10,
    CHAR_NO_BREAK_SPACE: 160,
    CHAR_PERCENT: 37,
    CHAR_PLUS: 43,
    CHAR_QUESTION_MARK: 63,
    CHAR_RIGHT_ANGLE_BRACKET: 62,
    CHAR_RIGHT_CURLY_BRACE: 125,
    CHAR_RIGHT_SQUARE_BRACKET: 93,
    CHAR_SEMICOLON: 59,
    CHAR_SINGLE_QUOTE: 39,
    CHAR_SPACE: 32,
    CHAR_TAB: 9,
    CHAR_UNDERSCORE: 95,
    CHAR_VERTICAL_LINE: 124,
    CHAR_ZERO_WIDTH_NOBREAK_SPACE: 65279,
    SEP: Sq.sep,
    extglobChars(t) {
      return {
        "!": {
          type: "negate",
          open: "(?:(?!(?:",
          close: `))${t.STAR})`
        },
        "?": {
          type: "qmark",
          open: "(?:",
          close: ")?"
        },
        "+": {
          type: "plus",
          open: "(?:",
          close: ")+"
        },
        "*": {
          type: "star",
          open: "(?:",
          close: ")*"
        },
        "@": {
          type: "at",
          open: "(?:",
          close: ")"
        }
      };
    },
    globChars(t) {
      return t === !0 ? Aq : Ib;
    }
  };
});
var el = f(Sn => {
  "use strict";

  var wq = require("path"),
    xq = process.platform === "win32",
    {
      REGEX_BACKSLASH: Mq,
      REGEX_REMOVE_BACKSLASH: Pq,
      REGEX_SPECIAL_CHARS: Lq,
      REGEX_SPECIAL_CHARS_GLOBAL: kq
    } = ha();
  Sn.isObject = t => t !== null && typeof t == "object" && !Array.isArray(t);
  Sn.hasRegexChars = t => Lq.test(t);
  Sn.isRegexChar = t => t.length === 1 && Sn.hasRegexChars(t);
  Sn.escapeRegex = t => t.replace(kq, "\\$1");
  Sn.toPosixSlashes = t => t.replace(Mq, "/");
  Sn.removeBackslashes = t => t.replace(Pq, e => e === "\\" ? "" : e);
  Sn.supportsLookbehinds = () => {
    let t = process.version.slice(1).split(".").map(Number);
    return t.length === 3 && t[0] >= 9 || t[0] === 8 && t[1] >= 10;
  };
  Sn.isWindows = t => t && typeof t.windows == "boolean" ? t.windows : xq === !0 || wq.sep === "\\";
  Sn.escapeLast = (t, e, n) => {
    let r = t.lastIndexOf(e, n);
    return r === -1 ? t : t[r - 1] === "\\" ? Sn.escapeLast(t, e, r - 1) : `${t.slice(0, r)}\\${t.slice(r)}`;
  };
  Sn.removePrefix = (t, e = {}) => {
    let n = t;
    return n.startsWith("./") && (n = n.slice(2), e.prefix = "./"), n;
  };
  Sn.wrapOutput = (t, e = {}, n = {}) => {
    let r = n.contains ? "" : "^",
      i = n.contains ? "" : "$",
      o = `${r}(?:${t})${i}`;
    return e.negated === !0 && (o = `(?:^(?!${o}).*$)`), o;
  };
});
var Fb = f((Y3, kb) => {
  "use strict";

  var Db = el(),
    {
      CHAR_ASTERISK: Cg,
      CHAR_AT: Fq,
      CHAR_BACKWARD_SLASH: Ta,
      CHAR_COMMA: Uq,
      CHAR_DOT: vg,
      CHAR_EXCLAMATION_MARK: Rg,
      CHAR_FORWARD_SLASH: Lb,
      CHAR_LEFT_CURLY_BRACE: yg,
      CHAR_LEFT_PARENTHESES: Og,
      CHAR_LEFT_SQUARE_BRACKET: Bq,
      CHAR_PLUS: qq,
      CHAR_QUESTION_MARK: wb,
      CHAR_RIGHT_CURLY_BRACE: Gq,
      CHAR_RIGHT_PARENTHESES: xb,
      CHAR_RIGHT_SQUARE_BRACKET: Yq
    } = ha(),
    Mb = t => t === Lb || t === Ta,
    Pb = t => {
      t.isPrefix !== !0 && (t.depth = t.isGlobstar ? 1 / 0 : 1);
    },
    Hq = (t, e) => {
      let n = e || {},
        r = t.length - 1,
        i = n.parts === !0 || n.scanToEnd === !0,
        o = [],
        a = [],
        s = [],
        c = t,
        l = -1,
        d = 0,
        _ = 0,
        u = !1,
        p = !1,
        g = !1,
        S = !1,
        T = !1,
        N = !1,
        v = !1,
        y = !1,
        A = !1,
        P = !1,
        F = 0,
        G,
        L,
        K = {
          value: "",
          depth: 0,
          isGlob: !1
        },
        W = () => l >= r,
        O = () => c.charCodeAt(l + 1),
        M = () => (G = L, c.charCodeAt(++l));
      for (; l < r;) {
        L = M();
        let I;
        if (L === Ta) {
          v = K.backslashes = !0, L = M(), L === yg && (N = !0);
          continue;
        }
        if (N === !0 || L === yg) {
          for (F++; W() !== !0 && (L = M());) {
            if (L === Ta) {
              v = K.backslashes = !0, M();
              continue;
            }
            if (L === yg) {
              F++;
              continue;
            }
            if (N !== !0 && L === vg && (L = M()) === vg) {
              if (u = K.isBrace = !0, g = K.isGlob = !0, P = !0, i === !0) continue;
              break;
            }
            if (N !== !0 && L === Uq) {
              if (u = K.isBrace = !0, g = K.isGlob = !0, P = !0, i === !0) continue;
              break;
            }
            if (L === Gq && (F--, F === 0)) {
              N = !1, u = K.isBrace = !0, P = !0;
              break;
            }
          }
          if (i === !0) continue;
          break;
        }
        if (L === Lb) {
          if (o.push(l), a.push(K), K = {
            value: "",
            depth: 0,
            isGlob: !1
          }, P === !0) continue;
          if (G === vg && l === d + 1) {
            d += 2;
            continue;
          }
          _ = l + 1;
          continue;
        }
        if (n.noext !== !0 && (L === qq || L === Fq || L === Cg || L === wb || L === Rg) === !0 && O() === Og) {
          if (g = K.isGlob = !0, S = K.isExtglob = !0, P = !0, L === Rg && l === d && (A = !0), i === !0) {
            for (; W() !== !0 && (L = M());) {
              if (L === Ta) {
                v = K.backslashes = !0, L = M();
                continue;
              }
              if (L === xb) {
                g = K.isGlob = !0, P = !0;
                break;
              }
            }
            continue;
          }
          break;
        }
        if (L === Cg) {
          if (G === Cg && (T = K.isGlobstar = !0), g = K.isGlob = !0, P = !0, i === !0) continue;
          break;
        }
        if (L === wb) {
          if (g = K.isGlob = !0, P = !0, i === !0) continue;
          break;
        }
        if (L === Bq) {
          for (; W() !== !0 && (I = M());) {
            if (I === Ta) {
              v = K.backslashes = !0, M();
              continue;
            }
            if (I === Yq) {
              p = K.isBracket = !0, g = K.isGlob = !0, P = !0;
              break;
            }
          }
          if (i === !0) continue;
          break;
        }
        if (n.nonegate !== !0 && L === Rg && l === d) {
          y = K.negated = !0, d++;
          continue;
        }
        if (n.noparen !== !0 && L === Og) {
          if (g = K.isGlob = !0, i === !0) {
            for (; W() !== !0 && (L = M());) {
              if (L === Og) {
                v = K.backslashes = !0, L = M();
                continue;
              }
              if (L === xb) {
                P = !0;
                break;
              }
            }
            continue;
          }
          break;
        }
        if (g === !0) {
          if (P = !0, i === !0) continue;
          break;
        }
      }
      n.noext === !0 && (S = !1, g = !1);
      let H = c,
        $ = "",
        b = "";
      d > 0 && ($ = c.slice(0, d), c = c.slice(d), _ -= d), H && g === !0 && _ > 0 ? (H = c.slice(0, _), b = c.slice(_)) : g === !0 ? (H = "", b = c) : H = c, H && H !== "" && H !== "/" && H !== c && Mb(H.charCodeAt(H.length - 1)) && (H = H.slice(0, -1)), n.unescape === !0 && (b && (b = Db.removeBackslashes(b)), H && v === !0 && (H = Db.removeBackslashes(H)));
      let C = {
        prefix: $,
        input: t,
        start: d,
        base: H,
        glob: b,
        isBrace: u,
        isBracket: p,
        isGlob: g,
        isExtglob: S,
        isGlobstar: T,
        negated: y,
        negatedExtglob: A
      };
      if (n.tokens === !0 && (C.maxDepth = 0, Mb(L) || a.push(K), C.tokens = a), n.parts === !0 || n.tokens === !0) {
        let I;
        for (let D = 0; D < o.length; D++) {
          let q = I ? I + 1 : d,
            Y = o[D],
            Q = t.slice(q, Y);
          n.tokens && (D === 0 && d !== 0 ? (a[D].isPrefix = !0, a[D].value = $) : a[D].value = Q, Pb(a[D]), C.maxDepth += a[D].depth), (D !== 0 || Q !== "") && s.push(Q), I = Y;
        }
        if (I && I + 1 < t.length) {
          let D = t.slice(I + 1);
          s.push(D), n.tokens && (a[a.length - 1].value = D, Pb(a[a.length - 1]), C.maxDepth += a[a.length - 1].depth);
        }
        C.slashes = o, C.parts = s;
      }
      return C;
    };
  kb.exports = Hq;
});