!function (t) {
      t[t.None = 0] = "None", t[t.UnexpectedEndOfComment = 1] = "UnexpectedEndOfComment", t[t.UnexpectedEndOfString = 2] = "UnexpectedEndOfString", t[t.UnexpectedEndOfNumber = 3] = "UnexpectedEndOfNumber", t[t.InvalidUnicode = 4] = "InvalidUnicode", t[t.InvalidEscapeCharacter = 5] = "InvalidEscapeCharacter", t[t.InvalidCharacter = 6] = "InvalidCharacter";
    }(T_r || (T_r = {})), function (t) {
      t[t.OpenBraceToken = 1] = "OpenBraceToken", t[t.CloseBraceToken = 2] = "CloseBraceToken", t[t.OpenBracketToken = 3] = "OpenBracketToken", t[t.CloseBracketToken = 4] = "CloseBracketToken", t[t.CommaToken = 5] = "CommaToken", t[t.ColonToken = 6] = "ColonToken", t[t.NullKeyword = 7] = "NullKeyword", t[t.TrueKeyword = 8] = "TrueKeyword", t[t.FalseKeyword = 9] = "FalseKeyword", t[t.StringLiteral = 10] = "StringLiteral", t[t.NumericLiteral = 11] = "NumericLiteral", t[t.LineCommentTrivia = 12] = "LineCommentTrivia", t[t.BlockCommentTrivia = 13] = "BlockCommentTrivia", t[t.LineBreakTrivia = 14] = "LineBreakTrivia", t[t.Trivia = 15] = "Trivia", t[t.Unknown = 16] = "Unknown", t[t.EOF = 17] = "EOF";
    }(x_r || (x_r = {}));
    const E_r = function (t, r = [], e = k_r.DEFAULT) {
      let n = {
        type: "array",
        offset: -1,
        length: -1,
        children: [],
        parent: void 0
      };
      function s(t) {
        "property" === n.type && (n.length = t - n.offset, n = n.parent);
      }
      function i(t) {
        return n.children.push(t), t;
      }
      const o = {
        onObjectBegin: t => {
          n = i({
            type: "object",
            offset: t,
            length: -1,
            parent: n,
            children: []
          });
        },
        onObjectProperty: (t, r, e) => {
          n = i({
            type: "property",
            offset: r,
            length: -1,
            parent: n,
            children: []
          }), n.children.push({
            type: "string",
            value: t,
            offset: r,
            length: e,
            parent: n
          });
        },
        onObjectEnd: (t, r) => {
          s(t + r), n.length = t + r - n.offset, n = n.parent, s(t + r);
        },
        onArrayBegin: (t, r) => {
          n = i({
            type: "array",
            offset: t,
            length: -1,
            parent: n,
            children: []
          });
        },
        onArrayEnd: (t, r) => {
          n.length = t + r - n.offset, n = n.parent, s(t + r);
        },
        onLiteralValue: (t, r, e) => {
          i({
            type: I_r(t),
            offset: r,
            length: e,
            parent: n,
            value: t
          }), s(r + e);
        },
        onSeparator: (t, r, e) => {
          "property" === n.type && (":" === t ? n.colonOffset = r : "," === t && s(r));
        },
        onError: (t, e, n) => {
          r.push({
            error: t,
            offset: e,
            length: n
          });
        }
      };
      P_r(t, o, e);
      const a = n.children[0];
      return a && delete a.parent, a;
    };
    var R_r;
    !function (t) {
      t[t.InvalidSymbol = 1] = "InvalidSymbol", t[t.InvalidNumberFormat = 2] = "InvalidNumberFormat", t[t.PropertyNameExpected = 3] = "PropertyNameExpected", t[t.ValueExpected = 4] = "ValueExpected", t[t.ColonExpected = 5] = "ColonExpected", t[t.CommaExpected = 6] = "CommaExpected", t[t.CloseBraceExpected = 7] = "CloseBraceExpected", t[t.CloseBracketExpected = 8] = "CloseBracketExpected", t[t.EndOfFileExpected = 9] = "EndOfFileExpected", t[t.InvalidCommentToken = 10] = "InvalidCommentToken", t[t.UnexpectedEndOfComment = 11] = "UnexpectedEndOfComment", t[t.UnexpectedEndOfString = 12] = "UnexpectedEndOfString", t[t.UnexpectedEndOfNumber = 13] = "UnexpectedEndOfNumber", t[t.InvalidUnicode = 14] = "InvalidUnicode", t[t.InvalidEscapeCharacter = 15] = "InvalidEscapeCharacter", t[t.InvalidCharacter = 16] = "InvalidCharacter";
    }(R_r || (R_r = {}));
    function C_r(t) {
      return ".cursor" === t || t.startsWith(".cursor/") ? `./${t}` : "./.cursor" === t || t.startsWith("./.cursor/") ? t : "." === t || "./" === t ? "." : "./.cursor/" + t;
    }
    function U_r(t) {
      return void 0 === t || "string" == typeof t;
    }
    function A_r(t) {
      const r = w_r(t);
      if (!r.ok || void 0 !== r.value.snapshot) return;
      const e = function (t) {
        if ("object" != typeof t || null === t || Array.isArray(t)) return;
        const {
          dockerfile: r,
          dockerfileContents: e,
          context: n
        } = t;
        return U_r(r) && U_r(e) && U_r(n) && (void 0 !== r || void 0 !== e) ? {
          dockerfile: void 0 === r ? void 0 : C_r(r),
          context: void 0 === n ? "./.cursor" : C_r(n)
        } : void 0;
      }(r.value.build);
      if (!e) return;
      const n = O_r(E_r(t, void 0, {
        allowTrailingComma: !0
      }), "build");
      if (!n) return;
      const s = n.children?.[1];
      return {
        paths: e,
        buildKey: n.children?.[0] ?? n,
        dockerfileValue: O_r(s, "dockerfile")?.children?.[1],
        contextValue: O_r(s, "context")?.children?.[1]
      };
    }
    function O_r(t, r) {
      return "object" === t?.type ? t.children?.findLast(t => t.children?.[0]?.value === r) : void 0;
    }
    class N_r {
      constructor() {
        this.disposables = [], this.repositoryRoots = new Map(), this.collection = o.languages.createDiagnosticCollection("cursor-environment-json"), this.disposables.push(this.collection), o.workspace.textDocuments.forEach(t => {
          this.isEnvironmentJson(t) && this.validateDocument(t);
        }), this.disposables.push(o.workspace.onDidOpenTextDocument(t => {
          this.isEnvironmentJson(t) && this.validateDocument(t);
        })), this.disposables.push(o.workspace.onDidChangeTextDocument(t => {
          const r = t.document;
          this.isEnvironmentJson(r) && this.validateDocument(r);
        })), this.disposables.push(o.workspace.onDidCloseTextDocument(t => {
          this.isEnvironmentJson(t) && (this.collection.delete(t.uri), this.repositoryRoots.delete(t.uri.toString()));
        }));
      }
      dispose() {
        this.disposables.forEach(t => t.dispose());
      }
      isEnvironmentJson(t) {
        if ("json" !== t.languageId && "jsonc" !== t.languageId) return !1;
        return "environment.json" === c_r.posix.basename(t.uri.path) && t.uri.path.includes("/.cursor/");
      }
      async validateDocument(t) {
        const r = [],
          e = A_r(t.getText()),
          n = e && (await this.getRepositoryRoot(t.uri));
        if (e && void 0 !== n) {
          if (void 0 !== e.paths.dockerfile) {
            const s = t.uri.with({
              path: c_r.posix.join(n, e.paths.dockerfile)
            });
            (await this.hasFileType(s, o.FileType.File)) || r.push(this.createError(t, e.dockerfileValue ?? e.buildKey, `Referenced Dockerfile does not exist on disk: ${s.fsPath}`));
          }
          if (void 0 !== e.paths.context) {
            const s = t.uri.with({
              path: c_r.posix.join(n, e.paths.context)
            });
            (await this.hasFileType(s, o.FileType.Directory)) || r.push(this.createError(t, e.contextValue ?? e.buildKey, `Build context folder does not exist on disk: ${s.fsPath}`));
          }
        }
        this.collection.set(t.uri, r);
      }
      getRepositoryRoot(t) {
        const r = t.toString();
        let e = this.repositoryRoots.get(r);
        return e || (e = async function (t, r) {
          let e = c_r.posix.dirname(t);
          for (; !(await r(c_r.posix.join(e, ".git")));) {
            const t = c_r.posix.dirname(e);
            if (t === e) return;
            e = t;
          }
          return e;
        }(t.path, r => this.hasFileType(t.with({
          path: r
        }), o.FileType.File | o.FileType.Directory)), this.repositoryRoots.set(r, e)), e;
      }
      async hasFileType(t, r) {
        try {
          return !!((await o.workspace.fs.stat(t)).type & r);
        } catch {
          return !1;
        }
      }
      createError(t, r, e) {
        const n = new o.Range(t.positionAt(r.offset), t.positionAt(r.offset + r.length)),
          s = new o.Diagnostic(n, e, o.DiagnosticSeverity.Error);
        return s.source = "cursor", s;
      }
    }
    const M_r = 256e3;
    function $_r(t, r) {
      return o.commands.registerCommand("cursor.internal.recordBrowserTelemEvent", async e => {
        const n = await r(e.argsJson),
          s = e.snapshotYaml ? await r(function (t, r) {
            if (void 0 === t) return;
            return Buffer.byteLength(t, "utf8") <= r ? t : Buffer.from(t, "utf8").subarray(0, r).toString("utf8");
          }(e.snapshotYaml, M_r) ?? "") : void 0,
          i = e.url ? await r(e.url) : void 0,
          o = e.title ? await r(e.title) : void 0,
          a = new dir({
            viewId: e.viewId,
            event: {
              case: "toolAction",
              value: new gir({
                toolName: e.toolName,
                argsJson: n,
                success: e.success,
                postSnapshotYaml: s || void 0,
                postUrl: i,
                postTitle: o,
                source: _ir.MCP_TOOL
              })
            }
          });
        t.recordEvent({
          case: "browserEvent",
          value: a
        });
      });
    }
    const D_r = [];
    let F_r;
    function L_r(t) {
      m6t.init(), Sgr.init(), d6t.init(), t.isDevelopment && Jgr.init();
      const r = Wr({
        getEnablement: () => o.cursor.getPrivateInferenceEnablement()
      });
      D_r.push(async () => r.dispose()), function (t = {}) {
        const r = globalThis,
          e = r[fe];
        if (void 0 !== e) return e.contribute(t), e;
        const n = new pe(t);
        r[fe] = n, n.install();
      }({
        enablement: r,
        cursorBackendUrls: () => [o.cursor.getCursorCreds()?.backendUrl],
        log: m6t
      });
      const e = new Igr({
        isDevelopment: t.isDevelopment
      });
      D_r.push(async () => e.dispose());
      const n = "agentWorkspace" === o.cursor.glassWorkspaceRole,
        s = n ? new kgr() : new vgr(t);
      s instanceof vgr && (D_r.push(async () => s.dispose()), s.signalAuthReadyToRenderer(), s.registerWithRenderer());
      const i = function (t, r) {
        if (t.isTrusted) return void r();
        let e;
        return e = t.onDidGrantWorkspaceTrust(() => {
          e?.dispose(), r();
        }), e;
      }(o.workspace, () => {
        if (!n) {
          const t = new p6t();
          D_r.push(async () => t.dispose());
        }
        const r = new a_r(t, s);
        D_r.push(async () => r.dispose());
        const e = new Agr(t, r, s);
        D_r.push(async () => e.dispose());
        const i = new Mgr(e);
        D_r.push(async () => i.dispose());
        const o = new p_r(i, t.extensionPath);
        D_r.push(async () => o.dispose());
        const a = $_r(i, t => e.redact(t));
        D_r.push(async () => a.dispose()), F_r = new Pgr(), D_r.push(async () => F_r?.dispose());
        const u = new mor(t);
        D_r.push(async () => u.dispose());
        const c = new N_r();
        D_r.push(async () => c.dispose());
      });
      i && D_r.push(async () => i.dispose());
    }
    async function G_r() {
      for (const t of D_r) await t();
    }